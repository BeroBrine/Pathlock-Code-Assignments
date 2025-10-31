using System.ComponentModel.DataAnnotations;

namespace ProjectManager.Api.Dtos
{
    public class SchedulerTaskDto
    {
        [Required]
        public string Title { get; set; }
        public int EstimatedHours { get; set; } 
        public DateTime? DueDate { get; set; }
        public List<string> Dependencies { get; set; } = new List<string>(); 
    }

    public class SchedulerRequestDto
    {
        public List<SchedulerTaskDto> Tasks { get; set; } 
    }

    public class SchedulerResponseDto
    {
        public List<string> RecommendedOrder { get; set; } 
    }
}
