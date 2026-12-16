
using System.Threading;
using MailKit.Net.Smtp;
using MailKit.Security;
using Microsoft.Extensions.Options;
using MimeKit;
using RamPortfolio.Api.Models;

namespace RamPortfolio.Api.Services;

public class EmailService : IEmailService
{
    private readonly EmailSettings _emailSettings;

    public EmailService(IOptions<EmailSettings> emailSettings)
    {
        _emailSettings = emailSettings.Value;
    }

    public async Task SendEmailAsync(
        string name,
        string email,
        string subject,
        string message)
    {
        var emailMessage = new MimeMessage();

        emailMessage.From.Add(
            new MailboxAddress("Ram Portfolio", _emailSettings.SenderEmail)
        );

        emailMessage.To.Add(
            MailboxAddress.Parse(_emailSettings.ReceiverEmail)
        );

        emailMessage.ReplyTo.Add(
            MailboxAddress.Parse(email)
        );

        emailMessage.Subject = $"Portfolio Contact: {subject}";

        emailMessage.Body = new TextPart("plain")
        {
            Text = $"""
                You have received a new message from your portfolio.

                Name: {name}
                Email: {email}
                Subject: {subject}

                Message:
                {message}
                """
        };

        using var smtpClient = new SmtpClient();

        await smtpClient.ConnectAsync(
            _emailSettings.SmtpServer,
            _emailSettings.Port,
            SecureSocketOptions.StartTls
        );

        await smtpClient.AuthenticateAsync(
            _emailSettings.SenderEmail,
            _emailSettings.AppPassword
        );

        var sendRequest = new SmtpSendRequest(emailMessage);

        await smtpClient.SendAsync(sendRequest);

        await smtpClient.DisconnectAsync(true);
    }
}
