
namespace RamPortfolio.Api.Models;

public class EmailSettings
{
    public string SmtpServer { get; set; } = string.Empty;

    public int Port { get; set; }

    public string SenderEmail { get; set; } = string.Empty;

    public string AppPassword { get; set; } = string.Empty;

    public string ReceiverEmail { get; set; } = string.Empty;
}
