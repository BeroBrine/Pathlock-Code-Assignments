using Microsoft.AspNetCore.Identity;

namespace ProjectManager.Api.Models
{
    public class ApplicationUser : IdentityUser
    {
        public virtual ICollection<Project> Projects { get; set; } = new List<Project>();
    }
}
