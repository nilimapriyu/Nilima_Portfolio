using PortfolioApi.Models;

namespace PortfolioApi.Services;

public interface IPortfolioService
{
    ProfileInfo GetProfile();
    List<SkillCategory> GetSkills();
    List<ExperienceItem> GetExperience();
    List<ProjectItem> GetProjects();
    List<EducationItem> GetEducation();
    ContactResponse SubmitContact(ContactRequest request);
    byte[] GenerateResumeContent();
}

public class PortfolioService : IPortfolioService
{
    private static readonly List<ContactRequest> Submissions = new();

    public ProfileInfo GetProfile() => new ProfileInfo
    {
        Name = "Nilima Patil",
        Title = "Full Stack .NET Developer",
        Email = "pnilima2909@gmail.com",
        Phone = "7020532909",
        Location = "India",
        YearsOfExperience = 4,
        Tagline = "Scalable Cloud-Native Enterprise Architectures, High-Throughput .NET Core Microservices & Reactive Angular Applications",
        Bio = "Full Stack Software Developer with 4+ years of experience delivering end-to-end enterprise applications across Healthcare, Reporting, and E-Commerce domains. Skilled in building scalable, cloud-native solutions using ASP.NET Core, C#, Angular, SQL Server, REST APIs, Microservices, Docker, Redis, and Microsoft Azure, with a strong focus on performance, security, and maintainability.",
        Highlights = new List<string>
        {
            "Architecting secure backend microservices & REST APIs with ASP.NET Core and C#",
            "Designing high-performance, modern front-ends using Angular Standalone Components & TypeScript",
            "Data tier optimization: SQL Server query tuning, stored procedures, indexing, and Redis caching",
            "Enterprise security: OAuth, JWT Authentication, RBAC, Secure Coding, and Fortify remediation",
            "Cloud deployments & containerization with Microsoft Azure, AWS EC2, and Docker CI/CD pipelines"
        },
        KeyStats = new List<StatItem>
        {
            new StatItem { Label = "Years Experience", Value = "4+", Subtext = "Enterprise Delivery" },
            new StatItem { Label = "Domains Mastered", Value = "3", Subtext = "Healthcare, Reporting, E-Comm" },
            new StatItem { Label = "APIs & Services", Value = "25+", Subtext = "Engineered & Scaled" },
            new StatItem { Label = "Security & Quality", Value = "100%", Subtext = "Fortify, SonarQube & Mend" }
        }
    };

    public List<SkillCategory> GetSkills() => new()
    {
        new SkillCategory
        {
            Category = "Frontend",
            Icon = "code",
            Description = "Modern, responsive, and reactive user interfaces built with Angular, TypeScript, and modern web standards.",
            Skills = new List<SkillItem>
            {
                new() { Name = "Angular", Proficiency = 96, Level = "Expert", Icon = "angular", Featured = true },
                new() { Name = "AngularJS", Proficiency = 88, Level = "Advanced", Icon = "angularjs" },
                new() { Name = "React", Proficiency = 85, Level = "Advanced", Icon = "react", Featured = true },
                new() { Name = "TypeScript", Proficiency = 94, Level = "Expert", Icon = "typescript", Featured = true },
                new() { Name = "JavaScript", Proficiency = 92, Level = "Expert", Icon = "javascript" },
                new() { Name = "jQuery", Proficiency = 85, Level = "Proficient", Icon = "jquery" },
                new() { Name = "Bootstrap", Proficiency = 90, Level = "Advanced", Icon = "bootstrap" },
                new() { Name = "HTML5", Proficiency = 95, Level = "Expert", Icon = "html5" },
                new() { Name = "CSS3", Proficiency = 92, Level = "Expert", Icon = "css3" }
            }
        },
        new SkillCategory
        {
            Category = "Backend",
            Icon = "server",
            Description = "High-performance microservices, RESTful APIs, and robust enterprise backend architectures.",
            Skills = new List<SkillItem>
            {
                new() { Name = "ASP.NET Core", Proficiency = 96, Level = "Expert", Icon = "dotnet", Featured = true },
                new() { Name = "ASP.NET MVC", Proficiency = 92, Level = "Expert", Icon = "mvc", Featured = true },
                new() { Name = "ASP.NET Web API", Proficiency = 95, Level = "Expert", Icon = "api", Featured = true },
                new() { Name = "C#", Proficiency = 96, Level = "Expert", Icon = "csharp", Featured = true },
                new() { Name = "REST APIs", Proficiency = 95, Level = "Expert", Icon = "rest" },
                new() { Name = "Microservices", Proficiency = 92, Level = "Expert", Icon = "microservices", Featured = true },
                new() { Name = "Entity Framework Core", Proficiency = 94, Level = "Expert", Icon = "efcore" },
                new() { Name = "LINQ", Proficiency = 94, Level = "Expert", Icon = "linq" },
                new() { Name = "Kafka", Proficiency = 84, Level = "Proficient", Icon = "kafka" },
                new() { Name = "Elasticsearch", Proficiency = 82, Level = "Proficient", Icon = "elastic" }
            }
        },
        new SkillCategory
        {
            Category = "Database & Caching",
            Icon = "database",
            Description = "Relational modeling, stored procedures, complex query tuning, and distributed in-memory caching.",
            Skills = new List<SkillItem>
            {
                new() { Name = "SQL Server", Proficiency = 95, Level = "Expert", Icon = "sql", Featured = true },
                new() { Name = "Stored Procedures", Proficiency = 95, Level = "Expert", Icon = "storedproc" },
                new() { Name = "Views", Proficiency = 92, Level = "Expert", Icon = "views" },
                new() { Name = "Query Optimization", Proficiency = 93, Level = "Expert", Icon = "optimization", Featured = true },
                new() { Name = "Redis", Proficiency = 91, Level = "Expert", Icon = "redis", Featured = true },
                new() { Name = "Azure Tables", Proficiency = 86, Level = "Advanced", Icon = "azuretables" },
                new() { Name = "Azure Blob Storage", Proficiency = 88, Level = "Advanced", Icon = "blobstorage" }
            }
        },
        new SkillCategory
        {
            Category = "Cloud & DevOps",
            Icon = "cloud",
            Description = "Cloud infrastructure, containerized deployments, and continuous integration/delivery pipelines.",
            Skills = new List<SkillItem>
            {
                new() { Name = "Microsoft Azure", Proficiency = 92, Level = "Expert", Icon = "azure", Featured = true },
                new() { Name = "Azure App Services", Proficiency = 90, Level = "Advanced", Icon = "appservices" },
                new() { Name = "Azure Key Vault", Proficiency = 88, Level = "Advanced", Icon = "keyvault" },
                new() { Name = "Azure Application Insights", Proficiency = 90, Level = "Advanced", Icon = "appinsights" },
                new() { Name = "AWS EC2", Proficiency = 84, Level = "Proficient", Icon = "aws" },
                new() { Name = "Docker", Proficiency = 89, Level = "Advanced", Icon = "docker", Featured = true },
                new() { Name = "CI/CD Pipelines", Proficiency = 87, Level = "Advanced", Icon = "cicd" }
            }
        },
        new SkillCategory
        {
            Category = "Security & Governance",
            Icon = "shield-check",
            Description = "Enterprise security standards, token-based authentication, RBAC, and static vulnerability remediation.",
            Skills = new List<SkillItem>
            {
                new() { Name = "OAuth", Proficiency = 94, Level = "Expert", Icon = "oauth", Featured = true },
                new() { Name = "JWT Authentication", Proficiency = 95, Level = "Expert", Icon = "jwt", Featured = true },
                new() { Name = "RBAC (Role-Based Access Control)", Proficiency = 95, Level = "Expert", Icon = "rbac", Featured = true },
                new() { Name = "Fortify", Proficiency = 90, Level = "Advanced", Icon = "fortify" },
                new() { Name = "Secure Coding", Proficiency = 94, Level = "Expert", Icon = "securecoding" }
            }
        },
        new SkillCategory
        {
            Category = "Reporting & Analytics",
            Icon = "file-text",
            Description = "Enterprise financial and healthcare analytics, multi-source data transformations, and custom reporting.",
            Skills = new List<SkillItem>
            {
                new() { Name = "SSRS", Proficiency = 90, Level = "Advanced", Icon = "ssrs", Featured = true },
                new() { Name = "Report Builder", Proficiency = 92, Level = "Expert", Icon = "reportbuilder", Featured = true },
                new() { Name = "Dashboard Development", Proficiency = 94, Level = "Expert", Icon = "dashboard" },
                new() { Name = "Data Transformation", Proficiency = 91, Level = "Expert", Icon = "transformation" }
            }
        },
        new SkillCategory
        {
            Category = "Testing, Tools & Methodology",
            Icon = "check-circle",
            Description = "Automated unit testing, static code analysis, agile workflows, and team collaboration.",
            Skills = new List<SkillItem>
            {
                new() { Name = "NUnit", Proficiency = 90, Level = "Advanced", Icon = "nunit" },
                new() { Name = "xUnit", Proficiency = 91, Level = "Advanced", Icon = "xunit", Featured = true },
                new() { Name = "Jest", Proficiency = 86, Level = "Advanced", Icon = "jest" },
                new() { Name = "Unit Testing", Proficiency = 93, Level = "Expert", Icon = "unittest" },
                new() { Name = "SonarQube", Proficiency = 90, Level = "Advanced", Icon = "sonarqube" },
                new() { Name = "Mend", Proficiency = 85, Level = "Proficient", Icon = "mend" },
                new() { Name = "Git", Proficiency = 95, Level = "Expert", Icon = "git", Featured = true },
                new() { Name = "TFS", Proficiency = 88, Level = "Advanced", Icon = "tfs" },
                new() { Name = "Agile/Scrum", Proficiency = 96, Level = "Expert", Icon = "agile" }
            }
        }
    };

    public List<ExperienceItem> GetExperience() => new()
    {
        new ExperienceItem
        {
            Id = "techblocks",
            Company = "TechBlocks",
            Role = "Senior Engineer – Engineering – L1",
            Period = "March 2026 – Present",
            Location = "Enterprise Client Delivery",
            IsCurrent = true,
            ProjectName = "Public Davos Builder Application",
            ProjectDescription = "Developed and maintained an enterprise-grade financial reporting and analytics platform, enabling users to create dynamic reports, interactive dashboards, and perform advanced data transformations across multiple data sources. The application supports secure authentication, report management, data visualization, and data export capabilities while ensuring scalability, performance, and reliability on AWS infrastructure.",
            Responsibilities = new List<string>
            {
                "Developed and maintained enterprise web application modules using ASP.NET MVC, C#, and Angular.",
                "Designed and consumed RESTful APIs for seamless integration between frontend and backend systems.",
                "Developed and optimized SQL Server queries, stored procedures, views, and database objects to improve application performance.",
                "Implemented Redis caching for frequently accessed data to reduce database load and improve API response times.",
                "Containerized application components using Docker to ensure consistent builds and smooth deployments across environments.",
                "Implemented new business features, resolved production issues, and enhanced existing functionalities.",
                "Worked extensively on Report Builder, Dashboard, and Data Transformation modules.",
                "Integrated OAuth-based Authentication and implemented Role-Based Authorization mechanisms.",
                "Performed package upgrades, dependency validation, and framework compatibility testing across multiple repositories.",
                "Identified and resolved Fortify Security Vulnerabilities and contributed to application security improvements.",
                "Participated in application performance tuning, optimization, and system stability enhancements.",
                "Collaborated with business analysts, QA teams, and developers in an Agile/Scrum environment.",
                "Participated in code reviews, testing activities, deployment support, and release management."
            },
            TechStack = new List<string> { "ASP.NET MVC", "C#", "Angular", "SQL Server", "Redis", "Docker", "AWS EC2", "OAuth", "RBAC", "Fortify", "Report Builder", "Data Transformation" }
        },
        new ExperienceItem
        {
            Id = "publicis",
            Company = "Publicis Resources",
            Role = "Associate L1",
            Period = "Sep 2024 – Sep 2025",
            Location = "Healthcare Technology Practice",
            IsCurrent = false,
            ProjectName = "Enterprise Healthcare Analytics System",
            ProjectDescription = "Designed and developed secure, scalable enterprise applications for Healthcare Reporting and Physician Data Management Systems.",
            Responsibilities = new List<string>
            {
                "Designed and developed secure, scalable enterprise applications for Healthcare Reporting and Physician Data Management Systems.",
                "Built and maintained backend services using ASP.NET Core, C#, REST APIs, Entity Framework Core, Microservices, and SQL Server.",
                "Developed modular reporting architectures supporting reusable medical templates, specialty mapping, and dynamic document generation.",
                "Implemented Role-Based Authentication and Authorization to ensure security and compliance of sensitive healthcare information.",
                "Optimized application performance through SQL Query Tuning, Redis caching strategies, and API performance enhancements.",
                "Developed Document Lifecycle Management solutions supporting report generation, downloads, archival, and historical tracking.",
                "Integrated Azure Application Insights for monitoring, telemetry, and proactive performance management.",
                "Automated deployment workflows using CI/CD pipelines and Docker to improve release quality and reduce deployment risks.",
                "Collaborated with business stakeholders and cross-functional teams to deliver scalable and compliance-driven healthcare solutions.",
                "Strengthened application quality by implementing automated unit testing and code optimization initiatives."
            },
            TechStack = new List<string> { "ASP.NET Core", "C#", "REST APIs", "Entity Framework Core", "Microservices", "SQL Server", "Redis", "Azure Application Insights", "Docker", "CI/CD", "xUnit" }
        },
        new ExperienceItem
        {
            Id = "cloudsleet-ecommerce",
            Company = "Cloudsleet Technologies Pvt. Ltd.",
            Role = "Software Developer",
            Period = "Aug 2021 – Aug 2024",
            Location = "Product & Solution Engineering",
            IsCurrent = false,
            ProjectName = "InterConnectCRM – E-Commerce Platform",
            ProjectDescription = "Built a comprehensive enterprise e-commerce platform for electronics and consumer products supporting multi-attribute catalog search, secure multi-channel payments, and administrative sales management.",
            Responsibilities = new List<string>
            {
                "Developed a comprehensive E-Commerce Platform for electronics and consumer products.",
                "Built advanced product catalog management systems with Search, Sorting, and Filtering capabilities.",
                "Designed product detail pages with specifications, media content, and inventory availability.",
                "Implemented Shopping Cart, Wishlist, and Customer Account Management functionalities.",
                "Developed secure checkout workflows supporting UPI, Credit/Debit Cards, and Net Banking payments.",
                "Created administrative dashboards for Inventory Management, Order Processing, and Sales Analytics.",
                "Integrated multiple data sources including FTP Servers, APIs, and databases for centralized data management.",
                "Enhanced overall system usability, performance, and customer experience."
            },
            TechStack = new List<string> { "ASP.NET Web API", "C#", "Angular", "JavaScript", "SQL Server", "Payment Gateways", "SSRS", "FTP Integrations" }
        },
        new ExperienceItem
        {
            Id = "cloudsleet-patient-portal",
            Company = "Cloudsleet Technologies Pvt. Ltd.",
            Role = "Software Developer",
            Period = "Aug 2021 – Aug 2024",
            Location = "Healthcare Product Division",
            IsCurrent = false,
            ProjectName = "Patient Portal X – Healthcare Management System",
            ProjectDescription = "Developed a secure healthcare collaboration platform connecting patients, healthcare providers, and caregivers with EMR confidentiality and automated clinical workflows.",
            Responsibilities = new List<string>
            {
                "Developed a secure healthcare collaboration platform connecting patients, healthcare providers, and caregivers.",
                "Implemented JWT Authentication and Role-Based Authorization to protect medical information.",
                "Built personalized dashboards displaying medical records, appointments, treatment plans, and medication reminders.",
                "Developed secure medical record sharing functionality among authorized users.",
                "Implemented medication management with dosage tracking, interaction monitoring, and automated alerts.",
                "Developed appointment scheduling modules with automated reminders and booking workflows.",
                "Integrated online payment and insurance management functionalities.",
                "Enhanced patient engagement through healthcare resources and treatment plan accessibility."
            },
            TechStack = new List<string> { "ASP.NET Web API", "C#", "Angular", "SQL Server", "JWT Authentication", "RBAC", "Payment Integration", "REST APIs" }
        }
    };

    public List<ProjectItem> GetProjects() => new()
    {
        new ProjectItem
        {
            Id = "davos-builder",
            Title = "Public Davos Builder Application",
            Subtitle = "Enterprise Financial Reporting & Dynamic Analytics Platform",
            Domain = "Reporting & Analytics",
            Category = "Enterprise Platform",
            Description = "Developed and maintained an enterprise-grade financial reporting and analytics platform enabling users to create dynamic reports, interactive dashboards, and perform advanced data transformations across multiple data sources on AWS infrastructure.",
            Architecture = "Layered Clean Architecture with ASP.NET MVC / C# Backend, Angular Frontend, Redis Distributed Caching, SQL Server Stored Procedures & Views, and Docker Containerization on AWS EC2.",
            KeyFeatures = new List<string>
            {
                "Dynamic Report Builder and interactive Dashboard Visualization modules",
                "Advanced data transformations across multi-source enterprise data feeds",
                "Sub-second report delivery via Redis caching for frequently accessed data",
                "OAuth-based Authentication and granular Role-Based Authorization (RBAC)",
                "Remediated Fortify Security Vulnerabilities ensuring 100% compliance"
            },
            TechStack = new List<string> { "ASP.NET MVC", "C#", "Angular", "SQL Server", "Redis", "Docker", "AWS EC2", "OAuth", "RBAC", "Fortify" },
            Metrics = new List<string> { "Optimized Query Performance", "Automated Multi-format Exports", "Hardened Security Posture" }
        },
        new ProjectItem
        {
            Id = "healthcare-analytics",
            Title = "Enterprise Healthcare Analytics System",
            Subtitle = "Healthcare Reporting & Physician Data Management Platform",
            Domain = "Healthcare & Life Sciences",
            Category = "Microservices & Cloud",
            Description = "Designed and developed secure, scalable enterprise applications for Healthcare Reporting and Physician Data Management Systems handling clinical workflows, specialty mappings, and regulatory reporting.",
            Architecture = "Microservices Architecture built on ASP.NET Core, C#, REST APIs, Entity Framework Core, SQL Server, Redis Caching, and Azure Application Insights.",
            KeyFeatures = new List<string>
            {
                "Modular reporting architecture supporting reusable medical templates & dynamic generation",
                "Document Lifecycle Management supporting report generation, downloads, and historical tracking",
                "Role-Based Authentication and Authorization safeguarding sensitive patient/physician records",
                "Proactive performance telemetry and diagnostics using Azure Application Insights",
                "Automated deployment workflows via CI/CD pipelines and Docker"
            },
            TechStack = new List<string> { "ASP.NET Core", "C#", "Microservices", "REST APIs", "EF Core", "SQL Server", "Redis", "Azure App Insights", "Docker", "CI/CD" },
            Metrics = new List<string> { "Optimized SQL Query Tuning", "Sub-200ms Latency", "Automated xUnit Test Suite" }
        },
        new ProjectItem
        {
            Id = "interconnect-crm",
            Title = "InterConnectCRM – E-Commerce Platform",
            Subtitle = "Electronics & Consumer Goods Multi-Channel Storefront",
            Domain = "E-Commerce & Retail",
            Category = "Full-Stack Application",
            Description = "Comprehensive E-Commerce platform for electronics and consumer products featuring faceted catalog search, shopping cart, customer accounts, payment gateway integrations, and executive administration dashboards.",
            Architecture = "Decoupled Web API architecture using ASP.NET Web API, C#, Angular, SQL Server, FTP integrations, and payment processor interfaces.",
            KeyFeatures = new List<string>
            {
                "Advanced product catalog management with multi-attribute search, sorting, and filtering",
                "Shopping Cart, Wishlist, and Customer Account Management",
                "Secure checkout supporting UPI, Credit/Debit Cards, and Net Banking",
                "Admin dashboards for Inventory Management, Order Processing, and Sales Analytics",
                "Centralized data sync integrating FTP servers, APIs, and relational databases"
            },
            TechStack = new List<string> { "ASP.NET Web API", "C#", "Angular", "JavaScript", "SQL Server", "Payment Gateways", "SSRS", "FTP Integrations" },
            Metrics = new List<string> { "Seamless Multi-Tier Payments", "Centralized FTP Sync", "Real-Time Sales Dashboards" }
        },
        new ProjectItem
        {
            Id = "patient-portal-x",
            Title = "Patient Portal X – Healthcare Management System",
            Subtitle = "Patient-Provider Collaboration & Connected Health Platform",
            Domain = "Healthcare & Telehealth",
            Category = "Full-Stack Web App",
            Description = "A secure healthcare collaboration platform connecting patients, healthcare providers, and caregivers to manage medical records, track prescriptions, schedule appointments, and coordinate care.",
            Architecture = "ASP.NET Web API backend with Angular client, JWT token authorization filters, role-based permissions, and automated notification services.",
            KeyFeatures = new List<string>
            {
                "Personalized dashboards displaying medical records, appointments, treatment plans, and medication reminders",
                "Secure medical record sharing functionality among authorized users",
                "Medication management with dosage tracking, interaction monitoring, and automated alerts",
                "Appointment scheduling modules with automated reminders and booking workflows",
                "Integrated online payment and insurance management functionalities"
            },
            TechStack = new List<string> { "ASP.NET Web API", "C#", "Angular", "SQL Server", "JWT Auth", "RBAC", "REST APIs" },
            Metrics = new List<string> { "Secure EMR Sharing", "Automated Dosage Reminders", "Online Insurance Processing" }
        }
    };

    public List<EducationItem> GetEducation() => new()
    {
        new EducationItem
        {
            Degree = "MBM - Master of Business Management (Computer Management)",
            Institution = "North Maharashtra University",
            Location = "Jalgaon, India",
            Year = "2017",
            Highlights = "Master's degree specializing in Computer Management, Enterprise Software Systems, Relational Database Management (RDBMS), Advanced Business Systems, and Software Engineering."
        }
    };

    public ContactResponse SubmitContact(ContactRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Name) || string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.Message))
        {
            return new ContactResponse
            {
                Success = false,
                Message = "Please provide all required fields (Name, Email, Message)."
            };
        }

        Submissions.Add(request);

        return new ContactResponse
        {
            Success = true,
            Message = $"Thank you {request.Name}! Your message has been received successfully. Nilima will get in touch with you at {request.Email} shortly.",
            SubmittedAt = DateTime.UtcNow
        };
    }

    public byte[] GenerateResumeContent()
    {
        var resumeText = $@"
================================================================================
                               NILIMA PATIL
                        Full Stack .NET Developer
      Email: pnilima2909@gmail.com  |  Phone: 7020532909  |  Location: India
================================================================================

PROFESSIONAL SUMMARY
--------------------------------------------------------------------------------
• Full Stack Software Developer with 4+ years of experience delivering end-to-end 
  enterprise applications across Healthcare, Reporting, and E-Commerce domains. 
  Skilled in building scalable, cloud-native solutions using ASP.NET Core, C#, 
  Angular, SQL Server, REST APIs, Microservices, Docker, Redis, and Microsoft Azure, 
  with a strong focus on performance, security, and maintainability.
• Experienced in designing and developing secure backend architectures, 
  high-performance front-end applications, and data-driven business solutions 
  supporting complex enterprise workflows. Proven expertise in API Development, 
  Database Optimization, Caching (Redis), Role-Based Access Control (RBAC), 
  Containerization (Docker), Cloud Deployments, and Application Modernization initiatives.
• Demonstrated success in enhancing application performance, modernizing legacy systems, 
  reducing deployment risks through automation, and developing reusable software 
  components that improve productivity and long-term maintainability. Strong ability 
  to transform business requirements into robust, scalable, and production-ready 
  software solutions within Agile environments.

TECHNICAL SKILLS
--------------------------------------------------------------------------------
• Frontend: Angular, AngularJS, React, TypeScript, JavaScript, jQuery, Bootstrap, HTML5, CSS3
• Backend: ASP.NET Core, ASP.NET MVC, ASP.NET Web API, C#, REST APIs, Microservices, Entity Framework Core, LINQ, Kafka, Elasticsearch
• Database & Caching: SQL Server, Stored Procedures, Views, Query Optimization, Redis, Azure Tables, Azure Blob Storage
• Cloud & DevOps: Microsoft Azure, Azure App Services, Azure Key Vault, Azure Application Insights, AWS EC2, Docker, CI/CD Pipelines
• Security: OAuth, JWT Authentication, RBAC, Fortify, Secure Coding
• Reporting & Analytics: SSRS, Report Builder, Dashboard Development, Data Transformation
• Testing & Monitoring: NUnit, xUnit, Jest, Unit Testing
• Tools: SonarQube, Fortify, Mend
• Version Control & Methodology: Git, TFS, Agile/Scrum

PROFESSIONAL EXPERIENCE
--------------------------------------------------------------------------------
TechBlocks                                                   March 2026 – Present
Role: Senior Engineer – Engineering – L1
Project: Public Davos Builder Application
• Developed and maintained an enterprise-grade financial reporting and analytics 
  platform, enabling users to create dynamic reports, interactive dashboards, and 
  perform advanced data transformations across multiple data sources. The application 
  supports secure authentication, report management, data visualization, and data export 
  capabilities while ensuring scalability, performance, and reliability on AWS infrastructure.
• Developed and maintained enterprise web application modules using ASP.NET MVC, C#, and Angular.
• Designed and consumed RESTful APIs for seamless integration between frontend and backend systems.
• Developed and optimized SQL Server queries, stored procedures, views, and database objects to improve application performance.
• Implemented Redis caching for frequently accessed data to reduce database load and improve API response times.
• Containerized application components using Docker to ensure consistent builds and smooth deployments across environments.
• Implemented new business features, resolved production issues, and enhanced existing functionalities.
• Worked extensively on Report Builder, Dashboard, and Data Transformation modules.
• Integrated OAuth-based Authentication and implemented Role-Based Authorization mechanisms.
• Performed package upgrades, dependency validation, and framework compatibility testing across multiple repositories.
• Identified and resolved Fortify Security Vulnerabilities and contributed to application security improvements.
• Participated in application performance tuning, optimization, and system stability enhancements.
• Collaborated with business analysts, QA teams, and developers in an Agile/Scrum environment.
• Participated in code reviews, testing activities, deployment support, and release management.

Publicis Resources                                           Sep 2024 – Sep 2025
Role: Associate L1
Project: Enterprise Healthcare Analytics System
• Designed and developed secure, scalable enterprise applications for Healthcare Reporting and Physician Data Management Systems.
• Built and maintained backend services using ASP.NET Core, C#, REST APIs, Entity Framework Core, Microservices, and SQL Server.
• Developed modular reporting architectures supporting reusable medical templates, specialty mapping, and dynamic document generation.
• Implemented Role-Based Authentication and Authorization to ensure security and compliance of sensitive healthcare information.
• Optimized application performance through SQL Query Tuning, Redis caching strategies, and API performance enhancements.
• Developed Document Lifecycle Management solutions supporting report generation, downloads, archival, and historical tracking.
• Integrated Azure Application Insights for monitoring, telemetry, and proactive performance management.
• Automated deployment workflows using CI/CD pipelines and Docker to improve release quality and reduce deployment risks.
• Collaborated with business stakeholders and cross-functional teams to deliver scalable and compliance-driven healthcare solutions.
• Strengthened application quality by implementing automated unit testing and code optimization initiatives.

Cloudsleet Technologies Pvt. Ltd.                            Aug 2021 – Aug 2024
Role: Software Developer
Project: InterConnectCRM – E-Commerce Platform
• Developed a comprehensive E-Commerce Platform for electronics and consumer products.
• Built advanced product catalog management systems with Search, Sorting, and Filtering capabilities.
• Designed product detail pages with specifications, media content, and inventory availability.
• Implemented Shopping Cart, Wishlist, and Customer Account Management functionalities.
• Developed secure checkout workflows supporting UPI, Credit/Debit Cards, and Net Banking payments.
• Created administrative dashboards for Inventory Management, Order Processing, and Sales Analytics.
• Integrated multiple data sources including FTP Servers, APIs, and databases for centralized data management.
• Enhanced overall system usability, performance, and customer experience.

Project: Patient Portal X – Healthcare Management System
• Developed a secure healthcare collaboration platform connecting patients, healthcare providers, and caregivers.
• Implemented JWT Authentication and Role-Based Authorization to protect medical information.
• Built personalized dashboards displaying medical records, appointments, treatment plans, and medication reminders.
• Developed secure medical record sharing functionality among authorized users.
• Implemented medication management with dosage tracking, interaction monitoring, and automated alerts.
• Developed appointment scheduling modules with automated reminders and booking workflows.
• Integrated online payment and insurance management functionalities.
• Enhanced patient engagement through healthcare resources and treatment plan accessibility.

EDUCATION
--------------------------------------------------------------------------------
• MBM - Master of Business Management (Computer Management) – North Maharashtra University, Jalgaon | 2017
================================================================================
";
        return System.Text.Encoding.UTF8.GetBytes(resumeText);
    }
}
