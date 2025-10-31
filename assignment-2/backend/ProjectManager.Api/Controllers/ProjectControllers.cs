using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProjectManager.Api.Data;
using ProjectManager.Api.Dtos;
using ProjectManager.Api.Models;
using System.Security.Claims;

namespace ProjectManager.Api.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class ProjectsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly UserManager<ApplicationUser> _userManager;

        public ProjectsController(ApplicationDbContext context, UserManager<ApplicationUser> userManager)
        {
            _context = context;
            _userManager = userManager;
        }

        private string GetUserId() => User.FindFirstValue("userId");

        [HttpGet]
        public async Task<IActionResult> GetProjects()
        {
            var userId = GetUserId();
            var projects = await _context.Projects
                .Where(p => p.UserId == userId)
                .Select(p => new ProjectDto
                {
                    Id = p.Id,
                    Title = p.Title,
                    Description = p.Description,
                    CreationDate = p.CreationDate,
                    Tasks = p.Tasks.Select(t => new TaskDto
                    {
                        Id = t.Id,
                        Title = t.Title,
                        IsCompleted = t.IsCompleted,
                        DueDate = t.DueDate,
                        ProjectId = t.ProjectId
                    }).ToList()
                })
                .ToListAsync();
            return Ok(projects);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetProject(Guid id)
        {
            var userId = GetUserId();
            var project = await _context.Projects
                .Include(p => p.Tasks)
                .FirstOrDefaultAsync(p => p.Id == id && p.UserId == userId);

            if (project == null)
            {
                return NotFound();
            }

            var projectDto = new ProjectDto
            {
                Id = project.Id,
                Title = project.Title,
                Description = project.Description,
                CreationDate = project.CreationDate,
                Tasks = project.Tasks.Select(t => new TaskDto
                {
                    Id = t.Id,
                    Title = t.Title,
                    IsCompleted = t.IsCompleted,
                    DueDate = t.DueDate,
                    ProjectId = t.ProjectId
                }).ToList()
            };
            return Ok(projectDto);
        }

        [HttpPost]
        public async Task<IActionResult> CreateProject([FromBody] ProjectCreateDto projectDto)
        {
            var userId = GetUserId();

            var user = await _userManager.FindByIdAsync(userId);
            if (user == null)
            {
                return Unauthorized("User for this token not found. Please log in again.");
            }

            var project = new Project
            {
                Id = Guid.NewGuid(),
                Title = projectDto.Title,
                Description = projectDto.Description,
                CreationDate = DateTime.UtcNow,
                UserId = userId
            };

            _context.Projects.Add(project);
            await _context.SaveChangesAsync();

            var projectDtoResult = new ProjectDto
            {
                Id = project.Id,
                Title = project.Title,
                Description = project.Description,
                CreationDate = project.CreationDate,
                Tasks = new List<TaskDto>() // A new project has no tasks
            };

            return CreatedAtAction(nameof(GetProject), new { id = project.Id }, projectDtoResult);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProject(Guid id)
        {
            var userId = GetUserId();
            var project = await _context.Projects.FirstOrDefaultAsync(p => p.Id == id && p.UserId == userId);

            if (project == null)
            {
                return NotFound();
            }

            _context.Projects.Remove(project);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        [HttpPost("{projectId}/tasks")]
        public async Task<IActionResult> CreateTask(Guid projectId, [FromBody] TaskCreateDto taskDto)
        {
            var userId = GetUserId();
            // Verify user owns the project
            var project = await _context.Projects.FirstOrDefaultAsync(p => p.Id == projectId && p.UserId == userId);
            if (project == null)
            {
                return Forbid("You do not own this project.");
            }

            var task = new TaskItem
            {
                Id = Guid.NewGuid(),
                Title = taskDto.Title,
                DueDate = taskDto.DueDate,
                IsCompleted = false,
                ProjectId = projectId
            };

            _context.Tasks.Add(task);
            await _context.SaveChangesAsync();

            var resultDto = new TaskDto
            {
                Id = task.Id,
                Title = task.Title,
                DueDate = task.DueDate,
                IsCompleted = task.IsCompleted,
                ProjectId = task.ProjectId
            };
            return Ok(resultDto);
        }

        [HttpPost("{projectId}/schedule")]
        public async Task<IActionResult> ScheduleTasks(Guid projectId, [FromBody] SchedulerRequestDto request)
        {
            var userId = GetUserId();
            var projectExists = await _context.Projects.AnyAsync(p => p.Id == projectId && p.UserId == userId);
            if (!projectExists)
            {
                return Forbid("You do not own this project.");
            }

            if (request.Tasks == null || !request.Tasks.Any())
            {
                return Ok(new SchedulerResponseDto { RecommendedOrder = new List<string>() });
            }

            try
            {
                var sortedOrder = TopologicalSort(request.Tasks);
                return Ok(new SchedulerResponseDto { RecommendedOrder = sortedOrder });
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { Message = ex.Message });
            }
        }

        private List<string> TopologicalSort(List<SchedulerTaskDto> tasks)
        {
            var inDegree = new Dictionary<string, int>();
            var adjList = new Dictionary<string, List<string>>();
            var taskTitles = tasks.Select(t => t.Title).ToHashSet();

            foreach (var task in tasks)
            {
                inDegree[task.Title] = 0;
                adjList[task.Title] = new List<string>();
            }

            foreach (var task in tasks)
            {
                foreach (var dep in task.Dependencies)
                {
                    if (taskTitles.Contains(dep))
                    {
                        adjList[dep].Add(task.Title);
                        inDegree[task.Title]++;
                    }
                    else
                    {
                        throw new ArgumentException($"Dependency '{dep}' for task '{task.Title}' does not exist.");
                    }
                }
            }

            var queue = new Queue<string>();
            foreach (var taskTitle in inDegree.Keys)
            {
                if (inDegree[taskTitle] == 0)
                {
                    queue.Enqueue(taskTitle);
                }
            }

            var sortedOrder = new List<string>();
            while (queue.Count > 0)
            {
                var currentTask = queue.Dequeue();
                sortedOrder.Add(currentTask);

                foreach (var neighbor in adjList[currentTask])
                {
                    inDegree[neighbor]--;
                    if (inDegree[neighbor] == 0)
                    {
                        queue.Enqueue(neighbor);
                    }
                }
            }

            if (sortedOrder.Count != tasks.Count)
            {
                throw new ArgumentException("A cycle was detected in the task dependencies. Cannot create a valid schedule.");
            }

            return sortedOrder;
        }
    }
}
