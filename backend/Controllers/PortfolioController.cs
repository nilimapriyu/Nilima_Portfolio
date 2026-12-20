using Microsoft.AspNetCore.Mvc;
using PortfolioApi.Models;
using PortfolioApi.Services;

namespace PortfolioApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PortfolioController : ControllerBase
{
    private readonly IPortfolioService _portfolioService;
    private readonly ILogger<PortfolioController> _logger;

    public PortfolioController(IPortfolioService portfolioService, ILogger<PortfolioController> logger)
    {
        _portfolioService = portfolioService;
        _logger = logger;
    }

    [HttpGet("profile")]
    public ActionResult<ProfileInfo> GetProfile()
    {
        return Ok(_portfolioService.GetProfile());
    }

    [HttpGet("skills")]
    public ActionResult<List<SkillCategory>> GetSkills()
    {
        return Ok(_portfolioService.GetSkills());
    }

    [HttpGet("experience")]
    public ActionResult<List<ExperienceItem>> GetExperience()
    {
        return Ok(_portfolioService.GetExperience());
    }

    [HttpGet("projects")]
    public ActionResult<List<ProjectItem>> GetProjects()
    {
        return Ok(_portfolioService.GetProjects());
    }

    [HttpGet("education")]
    public ActionResult<List<EducationItem>> GetEducation()
    {
        return Ok(_portfolioService.GetEducation());
    }

    [HttpPost("contact")]
    public ActionResult<ContactResponse> SubmitContact([FromBody] ContactRequest request)
    {
        _logger.LogInformation("Contact submission received from {Name} ({Email})", request.Name, request.Email);
        var result = _portfolioService.SubmitContact(request);
        if (!result.Success)
        {
            return BadRequest(result);
        }
        return Ok(result);
    }

    [HttpGet("resume/download")]
    public IActionResult DownloadResume()
    {
        var bytes = _portfolioService.GenerateResumeContent();
        return File(bytes, "text/plain", "Nilima_Patil_FullStack_DotNet_Resume.txt");
    }

    [HttpGet("health")]
    public IActionResult HealthCheck()
    {
        return Ok(new
        {
            status = "Online",
            timestamp = DateTime.UtcNow,
            framework = ".NET Core / C#",
            environment = "Production-Ready",
            version = "2.0.0"
        });
    }
}
