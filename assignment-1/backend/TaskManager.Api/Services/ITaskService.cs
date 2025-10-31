using TaskManager.Api.Models;

namespace TaskManager.Api.Services
{
    public interface ITaskService
    {
        Task<IEnumerable<TaskItem>> GetTasksAsync();
        Task<TaskItem> GetTaskByIdAsync(Guid id);
        Task<TaskItem> AddTaskAsync(TaskItem newTask);
        Task<bool> UpdateTaskAsync(Guid id, TaskItem taskToUpdate);
        Task<bool> DeleteTaskAsync(Guid id);
    }
}
