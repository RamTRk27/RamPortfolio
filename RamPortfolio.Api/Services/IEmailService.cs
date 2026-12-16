
namespace RamPortfolio.Api.Services;

public interface IEmailService
{
    Task SendEmailAsync(
        string name,
        string email,
        string subject,
        string message
    );
}
