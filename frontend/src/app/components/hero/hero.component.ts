import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="hero" class="hero-section">
      <!-- Background Ambient Glows -->
      <div class="ambient-glow ambient-glow-cyan hero-glow-1"></div>
      <div class="ambient-glow ambient-glow-purple hero-glow-2"></div>
      
      <!-- Subtle Grid Pattern -->
      <div class="grid-overlay"></div>

      <div class="container hero-container">
        <!-- Main Content -->
        <div class="hero-content">
          <!-- Welcome Pill -->
          <div class="hero-badge animate-fade-in">
            <span class="badge-sparkle">✨</span>
            <span>Enterprise Full-Stack Developer & Cloud Architect</span>
          </div>

          <!-- Hero Main Title -->
          <h1 class="hero-title">
            Hi, I'm <span class="text-gradient">Nilima Patil</span>
            <br>
            <span class="typing-role">{{ displayedRole() }}<span class="cursor">|</span></span>
          </h1>

          <!-- Hero Subtitle -->
          <p class="hero-description">
            Transforming complex business requirements into high-throughput, secure, and cloud-native software solutions. Specializing in 
            <strong class="highlight-cyan">ASP.NET Core</strong>, <strong class="highlight-purple">Angular</strong>, <strong class="highlight-cyan">Microservices</strong>, and <strong class="highlight-purple">Microsoft Azure</strong> across Healthcare, FinTech, and E-Commerce domains.
          </p>

          <!-- Action Buttons -->
          <div class="hero-actions">
            <a href="#projects" class="btn btn-primary">
              <span>View Featured Projects</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
              </svg>
            </a>

            <button (click)="portfolioService.downloadResume()" class="btn btn-secondary">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" x2="12" y1="15" y2="3"/>
              </svg>
              <span>Download Resume</span>
            </button>

            <a href="#contact" class="btn btn-outline">
              <span>Contact Me</span>
            </a>
          </div>

          <!-- Live Tech Stack Pills -->
          <div class="hero-tech-strip">
            <span class="tech-strip-label">Core Specializations:</span>
            <div class="tech-pills">
              <span class="tech-pill">.NET 8 / 9 / 10</span>
              <span class="tech-pill">C#</span>
              <span class="tech-pill">Angular 17+</span>
              <span class="tech-pill">SQL Server</span>
              <span class="tech-pill">Redis</span>
              <span class="tech-pill">Docker</span>
              <span class="tech-pill">Azure / AWS</span>
            </div>
          </div>
        </div>

        <!-- Visual Hero Card / Code Glass Card -->
        <div class="hero-visual">
          <div class="code-card glass-card animate-float">
            <!-- Window Header -->
            <div class="code-header">
              <div class="window-dots">
                <span class="dot dot-red"></span>
                <span class="dot dot-yellow"></span>
                <span class="dot dot-green"></span>
              </div>
              <div class="file-name font-mono">NilimaPatil.Architecture.cs</div>
              <div class="code-badge font-mono">.NET 10 & Angular</div>
            </div>

            <!-- Code Snippet -->
            <div class="code-body font-mono">
              <div class="code-line"><span class="token-keyword">public class</span> <span class="token-class">EnterpriseEngineer</span> : <span class="token-interface">IFullStackArchitect</span></div>
              <div class="code-line">&#123;</div>
              <div class="code-line indent-1"><span class="token-keyword">public string</span> Name =&gt; <span class="token-string">"Nilima Patil"</span>;</div>
              <div class="code-line indent-1"><span class="token-keyword">public string</span> Experience =&gt; <span class="token-string">"4+ Years Enterprise"</span>;</div>
              <div class="code-line indent-1"><span class="token-keyword">public string[]</span> TechStack =&gt; <span class="token-keyword">new</span>[] &#123;</div>
              <div class="code-line indent-2"><span class="token-string">"ASP.NET Core"</span>, <span class="token-string">"Angular"</span>, <span class="token-string">"C#"</span>,</div>
              <div class="code-line indent-2"><span class="token-string">"Microservices"</span>, <span class="token-string">"Redis"</span>, <span class="token-string">"SQL Server"</span></div>
              <div class="code-line indent-1">&#125;;</div>
              <div class="code-line indent-1"><span class="token-keyword">public bool</span> OpenForOpportunities =&gt; <span class="token-bool">true</span>;</div>
              <div class="code-line indent-1"><span class="token-keyword">public</span> <span class="token-class">SystemStatus</span> BuildScalableSystems()</div>
              <div class="code-line indent-1">&#123;</div>
              <div class="code-line indent-2"><span class="token-keyword">return</span> <span class="token-keyword">new</span> <span class="token-class">SystemStatus</span> &#123; Latency = <span class="token-string">"&lt; 50ms"</span>, Uptime = <span class="token-string">"99.99%"</span> &#125;;</div>
              <div class="code-line indent-1">&#125;</div>
              <div class="code-line">&#125;</div>
            </div>

            <!-- Interactive Terminal Footer -->
            <div class="code-footer">
              <div class="terminal-status">
                <span class="terminal-dot"></span>
                <span>Services Status: All Systems Operational</span>
              </div>
              <span class="terminal-latency">⚡ 12ms</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Hero Key Stats Grid -->
      <div class="container stats-container">
        <div class="stats-grid">
          @for (stat of portfolioService.profile().keyStats; track stat.label) {
            <div class="stat-card glass-card">
              <div class="stat-val text-gradient">{{ stat.value }}</div>
              <div class="stat-lbl">{{ stat.label }}</div>
              <div class="stat-sub">{{ stat.subtext }}</div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero-section {
      min-height: 100vh;
      padding-top: calc(var(--nav-height) + 3rem);
      padding-bottom: 4rem;
      display: flex;
      flex-direction: column;
      justify-content: center;
      position: relative;
      overflow: hidden;
    }

    .hero-glow-1 {
      top: 5%;
      left: -100px;
    }

    .hero-glow-2 {
      top: 25%;
      right: -100px;
    }

    .grid-overlay {
      position: absolute;
      inset: 0;
      background-image: radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px);
      background-size: 32px 32px;
      pointer-events: none;
      z-index: 0;
    }

    .hero-container {
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap: 3.5rem;
      align-items: center;
      position: relative;
      z-index: 1;
    }

    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.45rem 1rem;
      background: rgba(0, 242, 254, 0.08);
      border: 1px solid rgba(0, 242, 254, 0.25);
      border-radius: 9999px;
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--accent-cyan);
      margin-bottom: 1.5rem;
    }

    .badge-sparkle {
      font-size: 1rem;
    }

    .hero-title {
      font-size: 3.5rem;
      font-weight: 800;
      line-height: 1.15;
      margin-bottom: 1.5rem;
      letter-spacing: -0.03em;
    }

    .typing-role {
      font-size: 2.25rem;
      font-weight: 700;
      color: var(--text-primary);
      display: inline-block;
      min-height: 2.75rem;
    }

    .cursor {
      color: var(--accent-cyan);
      animation: blink 1s infinite;
    }

    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }

    .hero-description {
      font-size: 1.125rem;
      color: var(--text-secondary);
      line-height: 1.7;
      margin-bottom: 2.25rem;
      max-width: 620px;
    }

    .highlight-cyan {
      color: var(--accent-cyan);
    }

    .highlight-purple {
      color: #c77dff;
    }

    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      margin-bottom: 2.5rem;
    }

    .hero-tech-strip {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .tech-strip-label {
      font-size: 0.8125rem;
      font-weight: 600;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }

    .tech-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .tech-pill {
      padding: 0.3rem 0.75rem;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--bg-card-border);
      border-radius: 8px;
      font-size: 0.8125rem;
      font-weight: 600;
      color: var(--text-secondary);
      font-family: var(--font-mono);
      transition: all 0.2s ease;
    }

    .tech-pill:hover {
      border-color: var(--accent-cyan);
      color: var(--accent-cyan);
      background: rgba(0, 242, 254, 0.08);
      transform: translateY(-2px);
    }

    /* Code Card Visual */
    .hero-visual {
      position: relative;
      z-index: 1;
    }

    .code-card {
      background: rgba(13, 20, 36, 0.85);
      border: 1px solid rgba(0, 242, 254, 0.2);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4), 0 0 30px rgba(0, 242, 254, 0.1);
    }

    .code-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.85rem 1.25rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      background: rgba(10, 14, 23, 0.6);
    }

    .window-dots {
      display: flex;
      gap: 0.4rem;
    }

    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
    }

    .dot-red { background: #ff5f56; }
    .dot-yellow { background: #ffbd2e; }
    .dot-green { background: #27c93f; }

    .file-name {
      font-size: 0.8125rem;
      color: var(--text-secondary);
    }

    .code-badge {
      font-size: 0.75rem;
      padding: 0.15rem 0.5rem;
      border-radius: 4px;
      background: rgba(0, 242, 254, 0.12);
      color: var(--accent-cyan);
    }

    .code-body {
      padding: 1.25rem;
      font-size: 0.875rem;
      line-height: 1.6;
      color: #e2e8f0;
      overflow-x: auto;
    }

    .code-line {
      white-space: nowrap;
    }

    .indent-1 { padding-left: 1.25rem; }
    .indent-2 { padding-left: 2.5rem; }

    .token-keyword { color: #ff7b72; font-weight: 600; }
    .token-class { color: #79c0ff; font-weight: 600; }
    .token-interface { color: #d2a8ff; }
    .token-string { color: #a5d6ff; }
    .token-bool { color: #ff7b72; }

    .code-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.65rem 1.25rem;
      background: rgba(10, 14, 23, 0.6);
      border-top: 1px solid rgba(255, 255, 255, 0.06);
      font-size: 0.75rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
    }

    .terminal-status {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .terminal-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #10b981;
    }

    .terminal-latency {
      color: var(--accent-emerald);
      font-weight: 600;
    }

    /* Stats Grid */
    .stats-container {
      margin-top: 4.5rem;
      position: relative;
      z-index: 1;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
    }

    .stat-card {
      padding: 1.5rem;
      text-align: center;
      background: var(--bg-card);
    }

    .stat-val {
      font-size: 2.25rem;
      font-weight: 800;
      font-family: var(--font-heading);
      line-height: 1;
      margin-bottom: 0.5rem;
    }

    .stat-lbl {
      font-size: 0.9375rem;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 0.25rem;
    }

    .stat-sub {
      font-size: 0.78125rem;
      color: var(--text-muted);
      font-family: var(--font-mono);
    }

    @media (max-width: 960px) {
      .hero-container {
        grid-template-columns: 1fr;
        gap: 2.5rem;
      }
      .hero-title {
        font-size: 2.5rem;
      }
      .typing-role {
        font-size: 1.75rem;
      }
      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 640px) {
      .hero-title {
        font-size: 2.15rem;
      }
      .typing-role {
        font-size: 1.45rem;
      }
      .hero-actions {
        flex-direction: column;
      }
      .hero-actions .btn {
        width: 100%;
      }
      .stats-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class HeroComponent implements OnInit, OnDestroy {
  portfolioService = inject(PortfolioService);

  private roles: string[] = [
    'Full Stack .NET Developer',
    'ASP.NET Core & Microservices Architect',
    'Angular Enterprise Specialist',
    'Cloud & Distributed Caching Expert'
  ];

  displayedRole = signal<string>('Full Stack .NET Developer');
  private roleIndex = 0;
  private charIndex = 0;
  private isDeleting = false;
  private timer: any;

  ngOnInit() {
    this.startTypingEffect();
  }

  ngOnDestroy() {
    if (this.timer) {
      clearTimeout(this.timer);
    }
  }

  private startTypingEffect() {
    const currentRole = this.roles[this.roleIndex];
    const typingSpeed = this.isDeleting ? 40 : 80;

    if (!this.isDeleting && this.charIndex <= currentRole.length) {
      this.displayedRole.set(currentRole.substring(0, this.charIndex));
      this.charIndex++;
      this.timer = setTimeout(() => this.startTypingEffect(), typingSpeed);
    } else if (this.isDeleting && this.charIndex >= 0) {
      this.displayedRole.set(currentRole.substring(0, this.charIndex));
      this.charIndex--;
      this.timer = setTimeout(() => this.startTypingEffect(), typingSpeed);
    } else if (!this.isDeleting && this.charIndex > currentRole.length) {
      // Pause at full word
      this.timer = setTimeout(() => {
        this.isDeleting = true;
        this.startTypingEffect();
      }, 1800);
    } else if (this.isDeleting && this.charIndex < 0) {
      this.isDeleting = false;
      this.roleIndex = (this.roleIndex + 1) % this.roles.length;
      this.charIndex = 0;
      this.timer = setTimeout(() => this.startTypingEffect(), 300);
    }
  }
}
