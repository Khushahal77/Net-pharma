using System.ComponentModel.DataAnnotations;

namespace API.Models
{
    public class Order
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public int UserId { get; set; }

        public DateTime OrderDate { get; set; } = DateTime.UtcNow;

        [Required]
        public decimal Total { get; set; }

        [Required]
        public string Status { get; set; } = "Pending";

        public User User { get; set; } = null!;
        public List<OrderItem> Items { get; set; } = new();
    }
}
