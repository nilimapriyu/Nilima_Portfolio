import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { ProjectItem } from '../../models/portfolio.model';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="projects" class="section projects-section">
      <!-- Ambient Glow -->
      <div class="ambient-glow ambient-glow-cyan proj-glow"></div>

      <div class="container">
        <!-- Section Header -->
        <div class="section-header">
          <span class="section-tag">Featured Engineering Works</span>
          <h2 class="section-title">Enterprise Projects & Systems</h2>
          <p class="section-subtitle">
            Deep-dive into production-ready platforms architected and delivered with high performance, stringent security, and modern UX.
          </p>
        </div>

        <!-- Filter Toolbar -->
        <div class="projects-filter-bar">
          <div class="domain-filters">
            @for (filter of domainFilters; track filter) {
              <button 
                (click)="activeDomain.set(filter)" 
                class="domain-btn" 
                [class.active]="activeDomain() === filter">
                {{ filter }}
              </button>
            }
          </div>
        </div>

        <!-- Projects Grid -->
        <div class="projects-grid">
          @for (project of filteredProjects(); track project.id) {
            <div class="project-card glass-card">
              <!-- Top Domain & Category Badge -->
              <div class="card-header">
                <span class="badge badge-purple">{{ project.domain }}</span>
                <span class="category-pill font-mono">{{ project.category }}</span>
              </div>

              <!-- Title & Subtitle -->
              <h3 class="project-title">{{ project.title }}</h3>
              <div class="project-subtitle">{{ project.subtitle }}</div>

              <!-- Description -->
              <p class="project-desc">{{ project.description }}</p>

              <!-- Architecture Architecture Preview -->
              <div class="architecture-box">
                <div class="arch-label font-mono">⚡ ARCHITECTURE OVERVIEW</div>
                <div class="arch-text">{{ project.architecture }}</div>
              </div>

              <!-- Key Features List -->
              <div class="features-block">
                <div class="features-label font-mono">Key Capabilities:</div>
                <ul class="features-list">
                  @for (feat of project.keyFeatures; track feat) {
                    <li class="feat-item">
                      <span class="feat-dot"></span>
                      <span>{{ feat }}</span>
                    </li>
                  }
                </ul>
              </div>

              <!-- Key Metrics -->
              <div class="metrics-row">
                @for (metric of project.metrics; track metric) {
                  <span class="metric-badge font-mono">
                    <span class="metric-icon">📈</span>
                    <span>{{ metric }}</span>
                  </span>
                }
              </div>

              <!-- Tech Stack Pills Footer -->
              <div class="card-footer">
                <div class="tech-pills-wrap">
                  @for (tech of project.techStack; track tech) {
                    <span class="tech-pill-sm">{{ tech }}</span>
                  }
                </div>
                <button (click)="openProjectModal(project)" class="inspect-btn" title="Inspect Full Architecture">
                  <span>Architecture Deep-Dive</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" x2="21" y1="14" y2="3"/>
                  </svg>
                </button>
              </div>
            </div>
          }
        </div>
      </div>

      <!-- Project Modal Deep-Dive -->
      @if (selectedModalProject()) {
        <div class="modal-backdrop" (click)="closeModal()">
          <div class="modal-content glass-card" (click)="$event.stopPropagation()">
            <!-- Modal Header -->
            <div class="modal-header">
              <div>
                <span class="badge badge-purple">{{ selectedModalProject()!.domain }}</span>
                <h3 class="modal-title">{{ selectedModalProject()!.title }}</h3>
              </div>
              <button (click)="closeModal()" class="modal-close-btn" aria-label="Close modal">✕</button>
            </div>

            <!-- Modal Body -->
            <div class="modal-body">
              <div class="modal-section">
                <h4 class="modal-section-title">System Architecture & Design Pattern</h4>
                <p class="modal-text">{{ selectedModalProject()!.architecture }}</p>
              </div>

              <div class="modal-section">
                <h4 class="modal-section-title">Business Problem & Impact</h4>
                <p class="modal-text">{{ selectedModalProject()!.description }}</p>
              </div>

              <div class="modal-section">
                <h4 class="modal-section-title">Delivered Technical Features</h4>
                <ul class="modal-features-list">
                  @for (feature of selectedModalProject()!.keyFeatures; track feature) {
                    <li class="modal-feature-item">
                      <span class="feature-icon">✓</span>
                      <span>{{ feature }}</span>
                    </li>
                  }
                </ul>
              </div>

              <div class="modal-section">
                <h4 class="modal-section-title">Technology Ecosystem</h4>
                <div class="modal-tech-grid">
                  @for (tech of selectedModalProject()!.techStack; track tech) {
                    <div class="modal-tech-card">
                      <span class="font-mono">{{ tech }}</span>
                    </div>
                  }
                </div>
              </div>
            </div>

            <!-- Modal Footer -->
            <div class="modal-footer">
              <button (click)="closeModal()" class="btn btn-secondary">Close</button>
              <a href="#contact" (click)="closeModal()" class="btn btn-primary">Inquire About This Project</a>
            </div>
          </div>
        </div>
      }
    </section>
  `,
  styles: [`
    .projects-section {
      position: relative;
    }

    .proj-glow {
      top: 20%;
      left: -120px;
    }

    .projects-filter-bar {
      display: flex;
      justify-content: center;
      margin-bottom: 3rem;
    }

    .domain-filters {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      background: var(--bg-card);
      padding: 0.35rem;
      border-radius: 9999px;
      border: 1px solid var(--bg-card-border);
    }

    .domain-btn {
      padding: 0.55rem 1.25rem;
      background: transparent;
      border: none;
      border-radius: 9999px;
      color: var(--text-secondary);
      font-size: 0.875rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .domain-btn:hover {
      color: var(--text-primary);
    }

    .domain-btn.active {
      background: var(--gradient-accent);
      color: #0a0e17;
      font-weight: 700;
      box-shadow: 0 0 15px rgba(0, 242, 254, 0.3);
    }

    .projects-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 2rem;
    }

    .project-card {
      padding: 2.25rem;
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.25rem;
    }

    .category-pill {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    .project-title {
      font-size: 1.45rem;
      color: var(--text-primary);
      margin-bottom: 0.25rem;
    }

    .project-subtitle {
      font-size: 0.875rem;
      color: var(--accent-cyan);
      margin-bottom: 1.25rem;
      font-weight: 500;
    }

    .project-desc {
      font-size: 0.9375rem;
      color: var(--text-secondary);
      line-height: 1.6;
      margin-bottom: 1.25rem;
    }

    .architecture-box {
      padding: 1rem;
      background: rgba(0, 242, 254, 0.04);
      border-radius: 0.75rem;
      border: 1px dashed rgba(0, 242, 254, 0.2);
      margin-bottom: 1.25rem;
    }

    .arch-label {
      font-size: 0.6875rem;
      font-weight: 700;
      color: var(--accent-cyan);
      margin-bottom: 0.35rem;
      letter-spacing: 0.05em;
    }

    .arch-text {
      font-size: 0.8125rem;
      color: var(--text-secondary);
      line-height: 1.45;
    }

    .features-block {
      margin-bottom: 1.25rem;
      flex-grow: 1;
    }

    .features-label {
      font-size: 0.75rem;
      color: var(--text-muted);
      margin-bottom: 0.5rem;
      text-transform: uppercase;
    }

    .features-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
    }

    .feat-item {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
      font-size: 0.85rem;
      color: var(--text-secondary);
      line-height: 1.4;
    }

    .feat-dot {
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: var(--accent-cyan);
      margin-top: 6px;
      flex-shrink: 0;
    }

    .metrics-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 1.5rem;
    }

    .metric-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.3rem 0.65rem;
      background: rgba(16, 185, 129, 0.08);
      border: 1px solid rgba(16, 185, 129, 0.2);
      border-radius: 6px;
      font-size: 0.75rem;
      color: #34d399;
      font-weight: 600;
    }

    .card-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      padding-top: 1.25rem;
      border-top: 1px solid var(--bg-card-border);
      margin-top: auto;
    }

    .tech-pills-wrap {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
    }

    .tech-pill-sm {
      padding: 0.2rem 0.5rem;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 4px;
      font-size: 0.7rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
    }

    .inspect-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      background: transparent;
      border: none;
      color: var(--accent-cyan);
      font-size: 0.8125rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: gap 0.2s ease;
    }

    .inspect-btn:hover {
      gap: 0.6rem;
      text-decoration: underline;
    }

    /* Modal Styles */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.75);
      backdrop-filter: blur(8px);
      z-index: 2000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
    }

    .modal-content {
      max-width: 700px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
      padding: 2.5rem;
      background: var(--bg-primary);
      border: 1px solid var(--accent-cyan);
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.6);
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 2rem;
    }

    .modal-title {
      font-size: 1.75rem;
      color: var(--text-primary);
      margin-top: 0.5rem;
    }

    .modal-close-btn {
      background: transparent;
      border: 1px solid var(--bg-card-border);
      color: var(--text-primary);
      width: 36px;
      height: 36px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 1rem;
    }

    .modal-section {
      margin-bottom: 1.75rem;
    }

    .modal-section-title {
      font-size: 1rem;
      color: var(--accent-cyan);
      margin-bottom: 0.5rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .modal-text {
      color: var(--text-secondary);
      font-size: 0.9375rem;
      line-height: 1.6;
    }

    .modal-features-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .modal-feature-item {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      font-size: 0.9rem;
      color: var(--text-secondary);
    }

    .feature-icon {
      color: #10b981;
      font-weight: 700;
    }

    .modal-tech-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .modal-tech-card {
      padding: 0.4rem 0.8rem;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--bg-card-border);
      border-radius: 6px;
      font-size: 0.8125rem;
      color: var(--text-primary);
    }

    .modal-footer {
      display: flex;
      justify-content: flex-end;
      gap: 1rem;
      padding-top: 1.5rem;
      border-top: 1px solid var(--bg-card-border);
    }

    @media (max-width: 960px) {
      .projects-grid {
        grid-template-columns: 1fr;
      }
      .card-footer {
        flex-direction: column;
        align-items: flex-start;
      }
    }
  `]
})
export class ProjectsComponent {
  portfolioService = inject(PortfolioService);

  domainFilters = [
    'All Domains',
    'Reporting & Analytics',
    'Healthcare & Life Sciences',
    'E-Commerce & Retail'
  ];

  activeDomain = signal<string>('All Domains');
  selectedModalProject = signal<ProjectItem | null>(null);

  filteredProjects = computed(() => {
    const domain = this.activeDomain();
    const projects = this.portfolioService.projects();

    if (domain === 'All Domains') {
      return projects;
    }
    const searchToken = domain.toLowerCase().split(' ')[0];
    return projects.filter(p => p.domain.toLowerCase().includes(searchToken));
  });

  openProjectModal(project: ProjectItem) {
    this.selectedModalProject.set(project);
  }

  closeModal() {
    this.selectedModalProject.set(null);
  }
}
