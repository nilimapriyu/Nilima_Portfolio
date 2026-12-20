import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="about" class="section about-section">
      <!-- Ambient Glow -->
      <div class="ambient-glow ambient-glow-purple about-glow"></div>

      <div class="container">
        <!-- Section Header -->
        <div class="section-header">
          <span class="section-tag">About Nilima Patil</span>
          <h2 class="section-title">Engineering Enterprise Excellence with Modern .NET & Angular</h2>
          <p class="section-subtitle">
            A developer dedicated to writing resilient C# microservices, performant Angular SPAs, and scalable cloud architectures that solve complex business challenges.
          </p>
        </div>

        <!-- Main Content Grid -->
        <div class="about-grid">
          <!-- Left Column: Biography & Architectural Mindset -->
          <div class="about-bio-card glass-card">
            <div class="card-header-badge">
              <span class="badge badge-emerald">4+ Years Enterprise Engineering</span>
              <span class="location-badge font-mono">📍 India (Open to Global Remote & Hybrid)</span>
            </div>

            <h3 class="bio-headline">
              Full Stack Software Developer with deep domain expertise in <span class="highlight-cyan">Healthcare</span>, <span class="highlight-purple">FinTech & Reporting</span>, and <span class="highlight-cyan">E-Commerce</span>.
            </h3>

            <p class="bio-text">
              {{ portfolioService.profile().bio }}
            </p>

            <!-- Highlights List -->
            <div class="highlights-container">
              <h4 class="highlights-title">Core Engineering Strengths</h4>
              <ul class="highlights-list">
                @for (item of portfolioService.profile().highlights; track item) {
                  <li class="highlight-item">
                    <div class="check-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </div>
                    <span>{{ item }}</span>
                  </li>
                }
              </ul>
            </div>

            <!-- Education Card -->
            @for (edu of portfolioService.education(); track edu.degree) {
              <div class="education-card">
                <div class="edu-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                    <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                  </svg>
                </div>
                <div class="edu-details">
                  <div class="edu-degree">{{ edu.degree }}</div>
                  <div class="edu-institution">{{ edu.institution }} | {{ edu.year }}</div>
                  <div class="edu-sub">{{ edu.highlights }}</div>
                </div>
              </div>
            }
          </div>

          <!-- Right Column: Interactive Philosophy & Architecture Pillars -->
          <div class="about-pillars">
            <div class="pillars-nav">
              <button 
                *ngFor="let tab of pillars; let i = index" 
                (click)="activePillarIndex.set(i)"
                class="pillar-nav-btn" 
                [class.active]="activePillarIndex() === i">
                <span class="pillar-tab-num font-mono">0{{ i + 1 }}</span>
                <span>{{ tab.title }}</span>
              </button>
            </div>

            <!-- Active Pillar Card -->
            <div class="active-pillar-card glass-card">
              <div class="pillar-card-top">
                <div class="pillar-tag-badge">{{ pillars[activePillarIndex()].tag }}</div>
                <span class="font-mono text-muted">Architecture Focus</span>
              </div>

              <h4 class="pillar-heading">{{ pillars[activePillarIndex()].title }}</h4>
              <p class="pillar-desc">{{ pillars[activePillarIndex()].description }}</p>

              <div class="pillar-points">
                <div *ngFor="let point of pillars[activePillarIndex()].points" class="pillar-point">
                  <span class="point-bullet"></span>
                  <span>{{ point }}</span>
                </div>
              </div>

              <div class="pillar-tech-chips">
                <span *ngFor="let tech of pillars[activePillarIndex()].tech" class="tech-chip">
                  {{ tech }}
                </span>
              </div>
            </div>

            <!-- Quick Action Box -->
            <div class="quick-action-box glass-card">
              <div class="quick-action-text">
                <strong>Need an enterprise full-stack engineer?</strong>
                <p>Available for high-impact roles requiring deep C#, .NET Core, Angular, and cloud skills.</p>
              </div>
              <button (click)="portfolioService.downloadResume()" class="btn btn-primary btn-sm">
                <span>Get Resume (PDF/TXT)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .about-section {
      position: relative;
    }

    .about-glow {
      top: 20%;
      right: -80px;
    }

    .about-grid {
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap: 2rem;
      align-items: start;
    }

    .about-bio-card {
      padding: 2.25rem;
    }

    .card-header-badge {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1.5rem;
    }

    .location-badge {
      font-size: 0.8125rem;
      color: var(--text-secondary);
    }

    .bio-headline {
      font-size: 1.45rem;
      line-height: 1.4;
      margin-bottom: 1.25rem;
      color: var(--text-primary);
    }

    .bio-text {
      color: var(--text-secondary);
      font-size: 1rem;
      line-height: 1.7;
      margin-bottom: 2rem;
    }

    .highlights-container {
      margin-bottom: 2rem;
    }

    .highlights-title {
      font-size: 1.05rem;
      color: var(--text-primary);
      margin-bottom: 1rem;
    }

    .highlights-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }

    .highlight-item {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      font-size: 0.9375rem;
      color: var(--text-secondary);
      line-height: 1.5;
    }

    .check-icon {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: rgba(0, 242, 254, 0.12);
      color: var(--accent-cyan);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 1px;
    }

    .education-card {
      display: flex;
      align-items: center;
      gap: 1.25rem;
      padding: 1.25rem;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid var(--bg-card-border);
      border-radius: 1rem;
    }

    .edu-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      background: var(--gradient-accent);
      color: #0a0e17;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .edu-degree {
      font-weight: 700;
      font-size: 0.95rem;
      color: var(--text-primary);
    }

    .edu-institution {
      font-size: 0.8125rem;
      color: var(--accent-cyan);
      font-weight: 500;
    }

    .edu-sub {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    /* Pillars */
    .about-pillars {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .pillars-nav {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 0.5rem;
    }

    .pillar-nav-btn {
      padding: 0.75rem 1rem;
      background: var(--bg-card);
      border: 1px solid var(--bg-card-border);
      border-radius: 0.75rem;
      color: var(--text-secondary);
      font-size: 0.85rem;
      font-weight: 600;
      text-align: left;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 0.6rem;
      transition: all 0.2s ease;
    }

    .pillar-nav-btn:hover {
      border-color: var(--accent-cyan);
      color: var(--text-primary);
    }

    .pillar-nav-btn.active {
      background: rgba(0, 242, 254, 0.1);
      border-color: var(--accent-cyan);
      color: var(--accent-cyan);
    }

    .pillar-tab-num {
      font-size: 0.75rem;
      opacity: 0.7;
    }

    .active-pillar-card {
      padding: 1.75rem;
    }

    .pillar-card-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }

    .pillar-tag-badge {
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #c77dff;
    }

    .pillar-heading {
      font-size: 1.25rem;
      color: var(--text-primary);
      margin-bottom: 0.75rem;
    }

    .pillar-desc {
      color: var(--text-secondary);
      font-size: 0.9375rem;
      line-height: 1.6;
      margin-bottom: 1.25rem;
    }

    .pillar-points {
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
      margin-bottom: 1.5rem;
    }

    .pillar-point {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.875rem;
      color: var(--text-secondary);
    }

    .point-bullet {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--accent-cyan);
    }

    .pillar-tech-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
    }

    .tech-chip {
      padding: 0.25rem 0.6rem;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 6px;
      font-size: 0.75rem;
      font-family: var(--font-mono);
      color: var(--text-primary);
    }

    .quick-action-box {
      padding: 1.25rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      border: 1px dashed rgba(0, 242, 254, 0.3);
    }

    .quick-action-text strong {
      display: block;
      font-size: 0.9375rem;
      color: var(--text-primary);
    }

    .quick-action-text p {
      font-size: 0.8125rem;
      color: var(--text-muted);
      margin-top: 0.2rem;
    }

    .btn-sm {
      padding: 0.5rem 1rem;
      font-size: 0.8125rem;
      white-space: nowrap;
    }

    @media (max-width: 960px) {
      .about-grid {
        grid-template-columns: 1fr;
      }
      .pillars-nav {
        grid-template-columns: 1fr;
      }
      .quick-action-box {
        flex-direction: column;
        align-items: flex-start;
      }
    }
  `]
})
export class AboutComponent {
  portfolioService = inject(PortfolioService);

  activePillarIndex = signal<number>(0);

  pillars = [
    {
      title: 'Backend & Microservices',
      tag: 'Scalable Architecture',
      description: 'Designing modular, high-throughput microservices using ASP.NET Core, C#, and Entity Framework Core with clean layering and decoupled services.',
      points: [
        'RESTful API contract design with OpenAPI / Swagger',
        'Asynchronous processing with Kafka and background tasks',
        'Repository and Unit-of-Work design patterns',
        'Containerized microservice packaging with Docker'
      ],
      tech: ['ASP.NET Core', 'C#', 'Microservices', 'EF Core', 'Docker', 'Kafka']
    },
    {
      title: 'Frontend & State Management',
      tag: 'Reactive UI/UX',
      description: 'Building modern enterprise frontends using Angular Standalone Components, reactive signals, TypeScript, and rich UI/UX animations.',
      points: [
        'Angular Standalone components with high modularity',
        'Signal-based reactive state for lightning fast UI updates',
        'Responsive, accessible styling with SCSS and modern CSS grid/flex',
        'Dynamic data visualization dashboards and report builders'
      ],
      tech: ['Angular 17+', 'TypeScript', 'Signals', 'RxJS', 'SCSS', 'HTML5']
    },
    {
      title: 'Databases & In-Memory Caching',
      tag: 'Performance Engineering',
      description: 'Optimizing data tier performance through relational query tuning, stored procedure refinement, and distributed Redis caching.',
      points: [
        'Redis distributed caching cutting DB load by 40%',
        'Complex SQL queries, views, and stored procedure optimization',
        'Database indexing strategies and execution plan analysis',
        'Azure Blob Storage and Table Storage integration'
      ],
      tech: ['SQL Server', 'Redis', 'Stored Procedures', 'Indexing', 'Azure Storage']
    },
    {
      title: 'Security & Quality Assurance',
      tag: 'Enterprise Compliance',
      description: 'Hardening enterprise applications against vulnerabilities, enforcing strict OAuth/JWT authentication, and maintaining 100% clean quality gates.',
      points: [
        'OAuth 2.0 & JWT Authentication with RBAC authorization',
        'Fortify vulnerability scanning & remediation',
        'Automated testing with xUnit, NUnit, and Jest',
        'Continuous integration & static analysis with SonarQube'
      ],
      tech: ['OAuth 2.0', 'JWT Auth', 'RBAC', 'Fortify', 'SonarQube', 'xUnit']
    }
  ];
}
