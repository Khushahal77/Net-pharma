using API.Data;
using API.DTOs;
using API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrdersController : ControllerBase
    {
        private readonly AppDbContext _db;

        public OrdersController(AppDbContext db)
        {
            _db = db;
        }

        // POST: api/Orders  — Place a new order (requires auth)
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> PlaceOrder(PlaceOrderDTO dto)
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (userIdClaim == null)
                return Unauthorized();

            int userId = int.Parse(userIdClaim);

            if (dto.Items == null || dto.Items.Count == 0)
                return BadRequest("Order must have at least one item.");

            // Use a transaction to ensure stock consistency
            using var transaction = await _db.Database.BeginTransactionAsync();

            try
            {
                decimal total = 0;
                var orderItems = new List<OrderItem>();

                foreach (var item in dto.Items)
                {
                    var product = await _db.Products.FindAsync(item.ProductId);
                    if (product == null)
                        return BadRequest($"Product with ID {item.ProductId} not found.");

                    if (product.Stock < item.Quantity)
                        return BadRequest($"Insufficient stock for '{product.Name}'. Available: {product.Stock}, Requested: {item.Quantity}");

                    // Decrement stock
                    product.Stock -= item.Quantity;

                    total += product.Price * item.Quantity;

                    orderItems.Add(new OrderItem
                    {
                        ProductId = item.ProductId,
                        Quantity = item.Quantity,
                        UnitPrice = product.Price
                    });
                }

                var order = new Order
                {
                    UserId = userId,
                    OrderDate = DateTime.UtcNow,
                    Total = total,
                    Status = "Pending",
                    Items = orderItems
                };

                _db.Orders.Add(order);
                await _db.SaveChangesAsync();
                await transaction.CommitAsync();

                return Ok(new
                {
                    orderId = order.Id,
                    total = order.Total,
                    status = order.Status,
                    items = order.Items.Count
                });
            }
            catch (Exception)
            {
                await transaction.RollbackAsync();
                return StatusCode(500, "An error occurred while placing the order.");
            }
        }

        // GET: api/Orders  — Get logged-in user's orders (requires auth)
        [Authorize]
        [HttpGet]
        public async Task<IActionResult> GetMyOrders()
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (userIdClaim == null)
                return Unauthorized();

            int userId = int.Parse(userIdClaim);

            var orders = await _db.Orders
                .Where(o => o.UserId == userId)
                .Include(o => o.Items)
                    .ThenInclude(i => i.Product)
                .OrderByDescending(o => o.OrderDate)
                .Select(o => new
                {
                    id = o.Id,
                    date = o.OrderDate.ToString("yyyy-MM-dd"),
                    total = o.Total,
                    status = o.Status,
                    items = o.Items.Select(i => new
                    {
                        productId = i.ProductId,
                        productName = i.Product.Name,
                        quantity = i.Quantity,
                        unitPrice = i.UnitPrice
                    })
                })
                .ToListAsync();

            return Ok(orders);
        }
    }
}
