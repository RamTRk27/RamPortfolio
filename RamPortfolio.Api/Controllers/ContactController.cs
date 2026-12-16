
using Microsoft.AspNetCore.Mvc;
using RamPortfolio.Api.Models;
using RamPortfolio.Api.Services;

namespace RamPortfolio.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ContactController : ControllerBase
{
    private readonly IEmailService _emailService;
    private readonly ILogger<ContactController> _logger;

    public ContactController(
        IEmailService emailService,
        ILogger<ContactController> logger)
    {
        _emailService = emailService;
        _logger = logger;
    }

    [HttpPost]
    public async Task<IActionResult> SendMessage(
        [FromBody] ContactRequest request)
    {
        try
        {
            await _emailService.SendEmailAsync(
                request.Name,
                request.Email,
                request.Subject,
                request.Message
            );

            return Ok(new
            {
                success = true,
                message = "Your message has been sent successfully!"
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to send portfolio contact email.");

            return StatusCode(500, new
            {
                success = false,
                message = "Unable to send your message right now. Please try again later."
            });
        }
    }
}
