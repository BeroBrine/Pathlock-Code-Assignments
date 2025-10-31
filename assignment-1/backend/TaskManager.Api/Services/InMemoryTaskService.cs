using System.Collections.Concurrent;
using TaskManager.Api.Models;

namespace TaskManager.Api.Services
{
    public class InMemoryTaskService : ITaskService
    {
        private readonly ConcurrentDictionary<Guid, TaskItem> _tasks = new();

        public Task<IEnumerable<TaskItem>> GetTasksAsync()
        {
            return Task.FromResult(_tasks.Values.AsEnumerable());
        }

        public Task<TaskItem> AddTaskAsync(TaskItem newTask)
        {
            newTask.Id = Guid.NewGuid();
            _tasks[newTask.Id] = newTask;
            return Task.FromResult(newTask);
        }

        public Task<bool> DeleteTaskAsync(Guid id)
        {
            return Task.FromResult(_tasks.TryRemove(id, out _));
        }

        public Task<TaskItem> GetTaskByIdAsync(Guid id)
        {
            _tasks.TryGetValue(id, out var task);

            return Task.FromResult(task);
        }

        public Task<bool> UpdateTaskAsync(Guid id, TaskItem taskToUpdate)
        {
            if (!_tasks.ContainsKey(id))
            {
                return Task.FromResult(false);
            }

            taskToUpdate.Id = id;
            _tasks[id] = taskToUpdate;
            return Task.FromResult(true);
        }
    }
}
