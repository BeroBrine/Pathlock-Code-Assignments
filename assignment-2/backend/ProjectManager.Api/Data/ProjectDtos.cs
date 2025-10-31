using System.ComponentModel.DataAnnotations;

namespace ProjectManager.Api.Dtos
{
    public class ProjectCreateDto
    {
        [Required]
        [StringLength(100, MinimumLength = 3)]
        public string Title { get; set; }

        [StringLength(500)]
        public string? Description { get; set; }
    }

    public class ProjectDto
    {
        public Guid Id { get; set; }
        public string Title { get; set; }
        public string? Description { get; set; }
        public DateTime CreationDate { get; set; }
        public List<TaskDto> Tasks { get; set; } = new List<TaskDto>();
    }
}
