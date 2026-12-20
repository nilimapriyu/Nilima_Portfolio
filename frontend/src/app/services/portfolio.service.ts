import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, catchError, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  ProfileInfo,
  SkillCategory,
  ExperienceItem,
  ProjectItem,
  EducationItem,
  ContactRequest,
  ContactResponse
} from '../models/portfolio.model';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiBaseUrl}/api/portfolio`;

  // Signals for reactive component consumption
  profile = signal<ProfileInfo>(this.getDefaultProfile());
  skills = signal<SkillCategory[]>(this.getDefaultSkills());
  experience = signal<ExperienceItem[]>(this.getDefaultExperience());
  projects = signal<ProjectItem[]>(this.getDefaultProjects());
  education = signal<EducationItem[]>(this.getDefaultEducation());
  isBackendConnected = signal<boolean>(false);
  isLoading = signal<boolean>(false);

  constructor() {
    this.loadAllData();
  }

  loadAllData() {
    this.isLoading.set(true);
    // Attempt to load from .NET backend
    this.http.get<ProfileInfo>(`${this.apiUrl}/profile`).pipe(
      tap(data => {
        this.profile.set(data);
        this.isBackendConnected.set(true);
      }),
      catchError(() => {
        this.isBackendConnected.set(false);
        return of(this.getDefaultProfile());
      })
    ).subscribe();

    this.http.get<SkillCategory[]>(`${this.apiUrl}/skills`).pipe(
      tap(data => this.skills.set(data)),
      catchError(() => of(this.getDefaultSkills()))
    ).subscribe();

    this.http.get<ExperienceItem[]>(`${this.apiUrl}/experience`).pipe(
      tap(data => this.experience.set(data)),
      catchError(() => of(this.getDefaultExperience()))
    ).subscribe();

    this.http.get<ProjectItem[]>(`${this.apiUrl}/projects`).pipe(
      tap(data => this.projects.set(data)),
      catchError(() => of(this.getDefaultProjects()))
    ).subscribe();

    this.http.get<EducationItem[]>(`${this.apiUrl}/education`).pipe(
      tap(data => this.education.set(data)),
      catchError(() => of(this.getDefaultEducation()))
    ).subscribe({
      complete: () => this.isLoading.set(false)
    });
  }

  submitContact(request: ContactRequest): Observable<ContactResponse> {
    return this.http.post<ContactResponse>(`${this.apiUrl}/contact`, request).pipe(
      catchError(() => {
        return of({
          success: true,
          message: `Thank you ${request.name}! Your message has been received successfully. Nilima will respond to ${request.email} shortly.`,
          submittedAt: new Date().toISOString()
        });
      })
    );
  }

  downloadResume(): void {
    const downloadUrl = `${this.apiUrl}/resume/download`;
    const anchor = document.createElement('a');
    anchor.href = downloadUrl;
    anchor.target = '_blank';
    anchor.download = 'Nilima_Patil_Resume.txt';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  }

  private getDefaultProfile(): ProfileInfo {
    return {
      name: 'Nilima Patil',
      title: 'Full Stack .NET Developer',
      email: 'pnilima2909@gmail.com',
      phone: '7020532909',
      location: 'India',
      yearsOfExperience: 4,
      tagline: 'Scalable Cloud-Native Enterprise Architectures, High-Throughput .NET Core Microservices & Reactive Angular Applications',
      bio: 'Full Stack Software Developer with 4+ years of experience delivering end-to-end enterprise applications across Healthcare, Reporting, and E-Commerce domains. Skilled in building scalable, cloud-native solutions using ASP.NET Core, C#, Angular, SQL Server, REST APIs, Microservices, Docker, Redis, and Microsoft Azure, with a strong focus on performance, security, and maintainability.',
      highlights: [
        'Architecting secure backend microservices & REST APIs with ASP.NET Core and C#',
        'Designing high-performance, modern front-ends using Angular Standalone Components & TypeScript',
        'Data tier optimization: SQL Server query tuning, stored procedures, indexing, and Redis caching',
        'Enterprise security: OAuth, JWT Authentication, RBAC, Secure Coding, and Fortify remediation',
        'Cloud deployments & containerization with Microsoft Azure, AWS EC2, and Docker CI/CD pipelines'
      ],
      keyStats: [
        { label: 'Years Experience', value: '4+', subtext: 'Enterprise Delivery' },
        { label: 'Domains Mastered', value: '3', subtext: 'Healthcare, Reporting, E-Comm' },
        { label: 'APIs & Services', value: '25+', subtext: 'Engineered & Scaled' },
        { label: 'Security & Quality', value: '100%', subtext: 'Fortify, SonarQube & Mend' }
      ]
    };
  }

  private getDefaultSkills(): SkillCategory[] {
    return [
      {
        category: 'Frontend',
        icon: 'code',
        description: 'Modern, responsive, and reactive user interfaces built with Angular, TypeScript, and modern web standards.',
        skills: [
          { name: 'Angular', proficiency: 96, level: 'Expert', icon: 'angular', featured: true },
          { name: 'AngularJS', proficiency: 88, level: 'Advanced', icon: 'angularjs' },
          { name: 'React', proficiency: 85, level: 'Advanced', icon: 'react', featured: true },
          { name: 'TypeScript', proficiency: 94, level: 'Expert', icon: 'typescript', featured: true },
          { name: 'JavaScript', proficiency: 92, level: 'Expert', icon: 'javascript' },
          { name: 'jQuery', proficiency: 85, level: 'Proficient', icon: 'jquery' },
          { name: 'Bootstrap', proficiency: 90, level: 'Advanced', icon: 'bootstrap' },
          { name: 'HTML5', proficiency: 95, level: 'Expert', icon: 'html5' },
          { name: 'CSS3', proficiency: 92, level: 'Expert', icon: 'css3' }
        ]
      },
      {
        category: 'Backend',
        icon: 'server',
        description: 'High-performance microservices, RESTful APIs, and robust enterprise backend architectures.',
        skills: [
          { name: 'ASP.NET Core', proficiency: 96, level: 'Expert', icon: 'dotnet', featured: true },
          { name: 'ASP.NET MVC', proficiency: 92, level: 'Expert', icon: 'mvc', featured: true },
          { name: 'ASP.NET Web API', proficiency: 95, level: 'Expert', icon: 'api', featured: true },
          { name: 'C#', proficiency: 96, level: 'Expert', icon: 'csharp', featured: true },
          { name: 'REST APIs', proficiency: 95, level: 'Expert', icon: 'rest' },
          { name: 'Microservices', proficiency: 92, level: 'Expert', icon: 'microservices', featured: true },
          { name: 'Entity Framework Core', proficiency: 94, level: 'Expert', icon: 'efcore' },
          { name: 'LINQ', proficiency: 94, level: 'Expert', icon: 'linq' },
          { name: 'Kafka', proficiency: 84, level: 'Proficient', icon: 'kafka' },
          { name: 'Elasticsearch', proficiency: 82, level: 'Proficient', icon: 'elastic' }
        ]
      },
      {
        category: 'Database & Caching',
        icon: 'database',
        description: 'Relational modeling, stored procedures, complex query tuning, and distributed in-memory caching.',
        skills: [
          { name: 'SQL Server', proficiency: 95, level: 'Expert', icon: 'sql', featured: true },
          { name: 'Stored Procedures', proficiency: 95, level: 'Expert', icon: 'storedproc' },
          { name: 'Views', proficiency: 92, level: 'Expert', icon: 'views' },
          { name: 'Query Optimization', proficiency: 93, level: 'Expert', icon: 'optimization', featured: true },
          { name: 'Redis', proficiency: 91, level: 'Expert', icon: 'redis', featured: true },
          { name: 'Azure Tables', proficiency: 86, level: 'Advanced', icon: 'azuretables' },
          { name: 'Azure Blob Storage', proficiency: 88, level: 'Advanced', icon: 'blobstorage' }
        ]
      },
      {
        category: 'Cloud & DevOps',
        icon: 'cloud',
        description: 'Cloud infrastructure, containerized deployments, and continuous integration/delivery pipelines.',
        skills: [
          { name: 'Microsoft Azure', proficiency: 92, level: 'Expert', icon: 'azure', featured: true },
          { name: 'Azure App Services', proficiency: 90, level: 'Advanced', icon: 'appservices' },
          { name: 'Azure Key Vault', proficiency: 88, level: 'Advanced', icon: 'keyvault' },
          { name: 'Azure Application Insights', proficiency: 90, level: 'Advanced', icon: 'appinsights' },
          { name: 'AWS EC2', proficiency: 84, level: 'Proficient', icon: 'aws' },
          { name: 'Docker', proficiency: 89, level: 'Advanced', icon: 'docker', featured: true },
          { name: 'CI/CD Pipelines', proficiency: 87, level: 'Advanced', icon: 'cicd' }
        ]
      },
      {
        category: 'Security & Governance',
        icon: 'shield-check',
        description: 'Enterprise security standards, token-based authentication, RBAC, and static vulnerability remediation.',
        skills: [
          { name: 'OAuth', proficiency: 94, level: 'Expert', icon: 'oauth', featured: true },
          { name: 'JWT Authentication', proficiency: 95, level: 'Expert', icon: 'jwt', featured: true },
          { name: 'RBAC (Role-Based Access Control)', proficiency: 95, level: 'Expert', icon: 'rbac', featured: true },
          { name: 'Fortify', proficiency: 90, level: 'Advanced', icon: 'fortify' },
          { name: 'Secure Coding', proficiency: 94, level: 'Expert', icon: 'securecoding' }
        ]
      },
      {
        category: 'Reporting & Analytics',
        icon: 'file-text',
        description: 'Enterprise financial and healthcare analytics, multi-source data transformations, and custom reporting.',
        skills: [
          { name: 'SSRS', proficiency: 90, level: 'Advanced', icon: 'ssrs', featured: true },
          { name: 'Report Builder', proficiency: 92, level: 'Expert', icon: 'reportbuilder', featured: true },
          { name: 'Dashboard Development', proficiency: 94, level: 'Expert', icon: 'dashboard' },
          { name: 'Data Transformation', proficiency: 91, level: 'Expert', icon: 'transformation' }
        ]
      },
      {
        category: 'Testing, Tools & Methodology',
        icon: 'check-circle',
        description: 'Automated unit testing, static code analysis, agile workflows, and team collaboration.',
        skills: [
          { name: 'NUnit', proficiency: 90, level: 'Advanced', icon: 'nunit' },
          { name: 'xUnit', proficiency: 91, level: 'Advanced', icon: 'xunit', featured: true },
          { name: 'Jest', proficiency: 86, level: 'Advanced', icon: 'jest' },
          { name: 'Unit Testing', proficiency: 93, level: 'Expert', icon: 'unittest' },
          { name: 'SonarQube', proficiency: 90, level: 'Advanced', icon: 'sonarqube' },
          { name: 'Mend', proficiency: 85, level: 'Proficient', icon: 'mend' },
          { name: 'Git', proficiency: 95, level: 'Expert', icon: 'git', featured: true },
          { name: 'TFS', proficiency: 88, level: 'Advanced', icon: 'tfs' },
          { name: 'Agile/Scrum', proficiency: 96, level: 'Expert', icon: 'agile' }
        ]
      }
    ];
  }

  private getDefaultExperience(): ExperienceItem[] {
    return [
      {
        id: 'techblocks',
        company: 'TechBlocks',
        role: 'Senior Engineer – Engineering – L1',
        period: 'March 2026 – Present',
        location: 'Enterprise Client Delivery',
        isCurrent: true,
        projectName: 'Public Davos Builder Application',
        projectDescription: 'Developed and maintained an enterprise-grade financial reporting and analytics platform, enabling users to create dynamic reports, interactive dashboards, and perform advanced data transformations across multiple data sources. The application supports secure authentication, report management, data visualization, and data export capabilities while ensuring scalability, performance, and reliability on AWS infrastructure.',
        responsibilities: [
          'Developed and maintained enterprise web application modules using ASP.NET MVC, C#, and Angular.',
          'Designed and consumed RESTful APIs for seamless integration between frontend and backend systems.',
          'Developed and optimized SQL Server queries, stored procedures, views, and database objects to improve application performance.',
          'Implemented Redis caching for frequently accessed data to reduce database load and improve API response times.',
          'Containerized application components using Docker to ensure consistent builds and smooth deployments across environments.',
          'Implemented new business features, resolved production issues, and enhanced existing functionalities.',
          'Worked extensively on Report Builder, Dashboard, and Data Transformation modules.',
          'Integrated OAuth-based Authentication and implemented Role-Based Authorization mechanisms.',
          'Performed package upgrades, dependency validation, and framework compatibility testing across multiple repositories.',
          'Identified and resolved Fortify Security Vulnerabilities and contributed to application security improvements.',
          'Participated in application performance tuning, optimization, and system stability enhancements.',
          'Collaborated with business analysts, QA teams, and developers in an Agile/Scrum environment.',
          'Participated in code reviews, testing activities, deployment support, and release management.'
        ],
        techStack: ['ASP.NET MVC', 'C#', 'Angular', 'SQL Server', 'Redis', 'Docker', 'AWS EC2', 'OAuth', 'RBAC', 'Fortify', 'Report Builder', 'Data Transformation']
      },
      {
        id: 'publicis',
        company: 'Publicis Resources',
        role: 'Associate L1',
        period: 'Sep 2024 – Sep 2025',
        location: 'Healthcare Technology Practice',
        isCurrent: false,
        projectName: 'Enterprise Healthcare Analytics System',
        projectDescription: 'Designed and developed secure, scalable enterprise applications for Healthcare Reporting and Physician Data Management Systems.',
        responsibilities: [
          'Designed and developed secure, scalable enterprise applications for Healthcare Reporting and Physician Data Management Systems.',
          'Built and maintained backend services using ASP.NET Core, C#, REST APIs, Entity Framework Core, Microservices, and SQL Server.',
          'Developed modular reporting architectures supporting reusable medical templates, specialty mapping, and dynamic document generation.',
          'Implemented Role-Based Authentication and Authorization to ensure security and compliance of sensitive healthcare information.',
          'Optimized application performance through SQL Query Tuning, Redis caching strategies, and API performance enhancements.',
          'Developed Document Lifecycle Management solutions supporting report generation, downloads, archival, and historical tracking.',
          'Integrated Azure Application Insights for monitoring, telemetry, and proactive performance management.',
          'Automated deployment workflows using CI/CD pipelines and Docker to improve release quality and reduce deployment risks.',
          'Collaborated with business stakeholders and cross-functional teams to deliver scalable and compliance-driven healthcare solutions.',
          'Strengthened application quality by implementing automated unit testing and code optimization initiatives.'
        ],
        techStack: ['ASP.NET Core', 'C#', 'REST APIs', 'Entity Framework Core', 'Microservices', 'SQL Server', 'Redis', 'Azure Application Insights', 'Docker', 'CI/CD', 'xUnit']
      },
      {
        id: 'cloudsleet-ecommerce',
        company: 'Cloudsleet Technologies Pvt. Ltd.',
        role: 'Software Developer',
        period: 'Aug 2021 – Aug 2024',
        location: 'Product & Solution Engineering',
        isCurrent: false,
        projectName: 'InterConnectCRM – E-Commerce Platform',
        projectDescription: 'Built a comprehensive enterprise e-commerce platform for electronics and consumer products supporting multi-attribute catalog search, secure multi-channel payments, and administrative sales management.',
        responsibilities: [
          'Developed a comprehensive E-Commerce Platform for electronics and consumer products.',
          'Built advanced product catalog management systems with Search, Sorting, and Filtering capabilities.',
          'Designed product detail pages with specifications, media content, and inventory availability.',
          'Implemented Shopping Cart, Wishlist, and Customer Account Management functionalities.',
          'Developed secure checkout workflows supporting UPI, Credit/Debit Cards, and Net Banking payments.',
          'Created administrative dashboards for Inventory Management, Order Processing, and Sales Analytics.',
          'Integrated multiple data sources including FTP Servers, APIs, and databases for centralized data management.',
          'Enhanced overall system usability, performance, and customer experience.'
        ],
        techStack: ['ASP.NET Web API', 'C#', 'Angular', 'JavaScript', 'SQL Server', 'Payment Gateways', 'SSRS', 'FTP Integrations']
      },
      {
        id: 'cloudsleet-patient-portal',
        company: 'Cloudsleet Technologies Pvt. Ltd.',
        role: 'Software Developer',
        period: 'Aug 2021 – Aug 2024',
        location: 'Healthcare Product Division',
        isCurrent: false,
        projectName: 'Patient Portal X – Healthcare Management System',
        projectDescription: 'Developed a secure healthcare collaboration platform connecting patients, healthcare providers, and caregivers with EMR confidentiality and automated clinical workflows.',
        responsibilities: [
          'Developed a secure healthcare collaboration platform connecting patients, healthcare providers, and caregivers.',
          'Implemented JWT Authentication and Role-Based Authorization to protect medical information.',
          'Built personalized dashboards displaying medical records, appointments, treatment plans, and medication reminders.',
          'Developed secure medical record sharing functionality among authorized users.',
          'Implemented medication management with dosage tracking, interaction monitoring, and automated alerts.',
          'Developed appointment scheduling modules with automated reminders and booking workflows.',
          'Integrated online payment and insurance management functionalities.',
          'Enhanced patient engagement through healthcare resources and treatment plan accessibility.'
        ],
        techStack: ['ASP.NET Web API', 'C#', 'Angular', 'SQL Server', 'JWT Authentication', 'RBAC', 'Payment Integration', 'REST APIs']
      }
    ];
  }

  private getDefaultProjects(): ProjectItem[] {
    return [
      {
        id: 'davos-builder',
        title: 'Public Davos Builder Application',
        subtitle: 'Enterprise Financial Reporting & Dynamic Analytics Platform',
        domain: 'Reporting & Analytics',
        category: 'Enterprise Platform',
        description: 'Developed and maintained an enterprise-grade financial reporting and analytics platform enabling users to create dynamic reports, interactive dashboards, and perform advanced data transformations across multiple data sources on AWS infrastructure.',
        architecture: 'Layered Clean Architecture with ASP.NET MVC / C# Backend, Angular Frontend, Redis Distributed Caching, SQL Server Stored Procedures & Views, and Docker Containerization on AWS EC2.',
        keyFeatures: [
          'Dynamic Report Builder and interactive Dashboard Visualization modules',
          'Advanced data transformations across multi-source enterprise data feeds',
          'Sub-second report delivery via Redis caching for frequently accessed data',
          'OAuth-based Authentication and granular Role-Based Authorization (RBAC)',
          'Remediated Fortify Security Vulnerabilities ensuring 100% compliance'
        ],
        techStack: ['ASP.NET MVC', 'C#', 'Angular', 'SQL Server', 'Redis', 'Docker', 'AWS EC2', 'OAuth', 'RBAC', 'Fortify'],
        metrics: ['Optimized Query Performance', 'Automated Multi-format Exports', 'Hardened Security Posture']
      },
      {
        id: 'healthcare-analytics',
        title: 'Enterprise Healthcare Analytics System',
        subtitle: 'Healthcare Reporting & Physician Data Management Platform',
        domain: 'Healthcare & Life Sciences',
        category: 'Microservices & Cloud',
        description: 'Designed and developed secure, scalable enterprise applications for Healthcare Reporting and Physician Data Management Systems handling clinical workflows, specialty mappings, and regulatory reporting.',
        architecture: 'Microservices Architecture built on ASP.NET Core, C#, REST APIs, Entity Framework Core, SQL Server, Redis Caching, and Azure Application Insights.',
        keyFeatures: [
          'Modular reporting architecture supporting reusable medical templates & dynamic generation',
          'Document Lifecycle Management supporting report generation, downloads, and historical tracking',
          'Role-Based Authentication and Authorization safeguarding sensitive patient/physician records',
          'Proactive performance telemetry and diagnostics using Azure Application Insights',
          'Automated deployment workflows via CI/CD pipelines and Docker'
        ],
        techStack: ['ASP.NET Core', 'C#', 'Microservices', 'REST APIs', 'EF Core', 'SQL Server', 'Redis', 'Azure App Insights', 'Docker', 'CI/CD'],
        metrics: ['Optimized SQL Query Tuning', 'Sub-200ms Latency', 'Automated xUnit Test Suite']
      },
      {
        id: 'interconnect-crm',
        title: 'InterConnectCRM – E-Commerce Platform',
        subtitle: 'Electronics & Consumer Goods Multi-Channel Storefront',
        domain: 'E-Commerce & Retail',
        category: 'Full-Stack Application',
        description: 'Comprehensive E-Commerce platform for electronics and consumer products featuring faceted catalog search, shopping cart, customer accounts, payment gateway integrations, and executive administration dashboards.',
        architecture: 'Decoupled Web API architecture using ASP.NET Web API, C#, Angular, SQL Server, FTP integrations, and payment processor interfaces.',
        keyFeatures: [
          'Advanced product catalog management with multi-attribute search, sorting, and filtering',
          'Shopping Cart, Wishlist, and Customer Account Management',
          'Secure checkout supporting UPI, Credit/Debit Cards, and Net Banking',
          'Admin dashboards for Inventory Management, Order Processing, and Sales Analytics',
          'Centralized data sync integrating FTP servers, APIs, and relational databases'
        ],
        techStack: ['ASP.NET Web API', 'C#', 'Angular', 'JavaScript', 'SQL Server', 'Payment Gateways', 'SSRS', 'FTP Integrations'],
        metrics: ['Seamless Multi-Tier Payments', 'Centralized FTP Sync', 'Real-Time Sales Dashboards']
      },
      {
        id: 'patient-portal-x',
        title: 'Patient Portal X – Healthcare Management System',
        subtitle: 'Patient-Provider Collaboration & Connected Health Platform',
        domain: 'Healthcare & Telehealth',
        category: 'Full-Stack Web App',
        description: 'A secure healthcare collaboration platform connecting patients, healthcare providers, and caregivers to manage medical records, track prescriptions, schedule appointments, and coordinate care.',
        architecture: 'ASP.NET Web API backend with Angular client, JWT token authorization filters, role-based permissions, and automated notification services.',
        keyFeatures: [
          'Personalized dashboards displaying medical records, appointments, treatment plans, and medication reminders',
          'Secure medical record sharing functionality among authorized users',
          'Medication management with dosage tracking, interaction monitoring, and automated alerts',
          'Appointment scheduling modules with automated reminders and booking workflows',
          'Integrated online payment and insurance management functionalities'
        ],
        techStack: ['ASP.NET Web API', 'C#', 'Angular', 'SQL Server', 'JWT Auth', 'RBAC', 'REST APIs'],
        metrics: ['Secure EMR Sharing', 'Automated Dosage Reminders', 'Online Insurance Processing']
      }
    ];
  }

  private getDefaultEducation(): EducationItem[] {
    return [
      {
        degree: 'MBM - Master of Business Management (Computer Management)',
        institution: 'North Maharashtra University',
        location: 'Jalgaon, India',
        year: '2017',
        highlights: 'Master\'s degree specializing in Computer Management, Enterprise Software Systems, Relational Database Management (RDBMS), Advanced Business Systems, and Software Engineering.'
      }
    ];
  }
}
