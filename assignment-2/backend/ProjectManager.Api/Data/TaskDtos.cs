using System.ComponentModel.DataAnnotations;

namespace ProjectManager.Api.Dtos
{
    public class TaskCreateDto
    {
        [Required]
        public string Title { get; set; }
        public DateTime? DueDate { get; set; }
    }

    public class TaskUpdateDto
    {
        [Required]
        public string Title { get; set; }
        public DateTime? DueDate { get; set; }
        public bool IsCompleted { get; set; }
    }

    public class TaskDto
    {
        public Guid Id { get; set; }
        public string Title { get; set; }
        public DateTime? DueDate { get; set; }
        public bool IsCompleted { get; set; }
        public Guid ProjectId { get; set; }
    }
}
