namespace PortfolioApi.Models;

public class ProfileInfo
{
    public string Name { get; set; } = "Nilima Patil";
    public string Title { get; set; } = "Full Stack .NET Developer";
    public string Email { get; set; } = "pnilima2909@gmail.com";
    public string Phone { get; set; } = "7020532909";
    public string Location { get; set; } = "India";
    public int YearsOfExperience { get; set; } = 4;
    public string Tagline { get; set; } = "Crafting Scalable, Cloud-Native Enterprise Applications & Resilient Microservices";
    public string Bio { get; set; } = "Full Stack Software Developer with 4+ years of experience delivering end-to-end enterprise applications across Healthcare, Reporting, and E-Commerce domains. Skilled in building scalable, cloud-native solutions using ASP.NET Core, C#, Angular, SQL Server, REST APIs, Microservices, Docker, Redis, and Microsoft Azure, with a strong focus on performance, security, and maintainability.";
    public List<string> Highlights { get; set; } = new()
    {
        "Architecting high-throughput REST APIs & Microservices with ASP.NET Core",
        "Modern frontend development with Angular Standalone Components & State Management",
        "Performance tuning with Redis caching, SQL optimization, and asynchronous processing",
        "Enterprise security integration: OAuth 2.0, JWT, RBAC, and Fortify vulnerability remediation",
        "Cloud-native deployments on Microsoft Azure (App Services, Key Vault, Application Insights) & AWS"
    };
    public List<StatItem> KeyStats { get; set; } = new()
    {
        new StatItem { Label = "Years Experience", Value = "4+", Subtext = "Enterprise Delivery" },
        new StatItem { Label = "Domains Mastered", Value = "3", Subtext = "Healthcare, FinTech, E-Comm" },
        new StatItem { Label = "APIs & Services", Value = "25+", Subtext = "Built & Optimized" },
        new StatItem { Label = "Security & Compliance", Value = "100%", Subtext = "Fortify / SonarQube Clean" }
    };
}

public class StatItem
{
    public string Label { get; set; } = string.Empty;
    public string Value { get; set; } = string.Empty;
    public string Subtext { get; set; } = string.Empty;
}

public class SkillCategory
{
    public string Category { get; set; } = string.Empty;
    public string Icon { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public List<SkillItem> Skills { get; set; } = new();
}

public class SkillItem
{
    public string Name { get; set; } = string.Empty;
    public int Proficiency { get; set; }
    public string Level { get; set; } = "Advanced"; // Expert, Advanced, Proficient
    public string Icon { get; set; } = string.Empty;
    public bool Featured { get; set; }
}

public class ExperienceItem
{
    public string Id { get; set; } = string.Empty;
    public string Company { get; set; } = string.Empty;
    public string Role { get; set; } = string.Empty;
    public string Period { get; set; } = string.Empty;
    public string Location { get; set; } = "Remote / Hybrid";
    public string ProjectName { get; set; } = string.Empty;
    public string ProjectDescription { get; set; } = string.Empty;
    public List<string> Responsibilities { get; set; } = new();
    public List<string> TechStack { get; set; } = new();
    public bool IsCurrent { get; set; }
}

public class ProjectItem
{
    public string Id { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Subtitle { get; set; } = string.Empty;
    public string Domain { get; set; } = string.Empty; // Healthcare, FinTech, E-Commerce
    public string Description { get; set; } = string.Empty;
    public string Architecture { get; set; } = string.Empty;
    public List<string> KeyFeatures { get; set; } = new();
    public List<string> TechStack { get; set; } = new();
    public List<string> Metrics { get; set; } = new();
    public string Category { get; set; } = string.Empty;
}

public class EducationItem
{
    public string Degree { get; set; } = string.Empty;
    public string Institution { get; set; } = string.Empty;
    public string Location { get; set; } = string.Empty;
    public string Year { get; set; } = string.Empty;
    public string Highlights { get; set; } = string.Empty;
}

public class ContactRequest
{
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Subject { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
}

public class ContactResponse
{
    public bool Success { get; set; }
    public string Message { get; set; } = string.Empty;
    public DateTime SubmittedAt { get; set; } = DateTime.UtcNow;
}
