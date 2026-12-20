import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="experience" class="section experience-section">
      <!-- Ambient Glow -->
      <div class="ambient-glow ambient-glow-purple exp-glow"></div>

      <div class="container">
        <!-- Section Header -->
        <div class="section-header">
          <span class="section-tag">Career Journey</span>
          <h2 class="section-title">Professional Experience</h2>
          <p class="section-subtitle">
            A proven track record of engineering mission-critical applications across enterprise financial analytics, healthcare, and e-commerce platforms.
          </p>
        </div>

        <!-- Experience Timeline -->
        <div class="timeline-wrapper">
          <div class="timeline-line"></div>

          @for (item of portfolioService.experience(); track item.id; let i = $index) {
            <div class="timeline-item" [class.is-current]="item.isCurrent">
              <!-- Timeline Marker -->
              <div class="timeline-marker">
                <div class="marker-dot" [class.current-dot]="item.isCurrent"></div>
              </div>

              <!-- Timeline Content Card -->
              <div class="timeline-card glass-card">
                <!-- Card Header -->
                <div class="card-top">
                  <div>
                    <div class="company-role-wrap">
                      <h3 class="company-name">{{ item.company }}</h3>
                      @if (item.isCurrent) {
                        <span class="badge badge-emerald">Current Position</span>
                      }
                    </div>
                    <div class="role-title">{{ item.role }}</div>
                  </div>

                  <div class="period-location">
                    <span class="period-badge font-mono">📅 {{ item.period }}</span>
                    <span class="location-text">📍 {{ item.location }}</span>
                  </div>
                </div>

                <!-- Project Highlight Banner -->
                <div class="project-spotlight">
                  <div class="spotlight-title font-mono">
                    <span class="spotlight-tag">PROJECT:</span>
                    <strong>{{ item.projectName }}</strong>
                  </div>
                  <p class="spotlight-desc">{{ item.projectDescription }}</p>
                </div>

                <!-- Responsibilities & Achievements -->
                <div class="responsibilities-block">
                  <h4 class="resp-heading">Key Engineering Deliverables & Impact:</h4>
                  <ul class="resp-list">
                    @for (resp of item.responsibilities; track resp) {
                      <li class="resp-item">
                        <span class="resp-icon">▹</span>
                        <span>{{ resp }}</span>
                      </li>
                    }
                  </ul>
                </div>

                <!-- Tech Stack Tags -->
                <div class="exp-tech-stack">
                  <span class="tech-tag-label font-mono">Tech Stack:</span>
                  <div class="tech-tags">
                    @for (tech of item.techStack; track tech) {
                      <span class="tech-tag">{{ tech }}</span>
                    }
                  </div>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .experience-section {
      position: relative;
    }

    .exp-glow {
      top: 30%;
      right: -100px;
    }

    .timeline-wrapper {
      position: relative;
      max-width: 960px;
      margin: 0 auto;
      padding-left: 2.5rem;
    }

    .timeline-line {
      position: absolute;
      left: 10px;
      top: 20px;
      bottom: 20px;
      width: 2px;
      background: linear-gradient(to bottom, var(--accent-cyan), var(--accent-purple), rgba(255, 255, 255, 0.05));
    }

    .timeline-item {
      position: relative;
      margin-bottom: 3.5rem;
    }

    .timeline-item:last-child {
      margin-bottom: 0;
    }

    .timeline-marker {
      position: absolute;
      left: -2.5rem;
      top: 1.75rem;
      transform: translateX(-50%);
      z-index: 2;
    }

    .marker-dot {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: var(--bg-primary);
      border: 3px solid var(--accent-cyan);
      box-shadow: 0 0 12px var(--accent-cyan);
      transition: all 0.3s ease;
    }

    .marker-dot.current-dot {
      border-color: #10b981;
      box-shadow: 0 0 15px #10b981;
      animation: pulse-dot 2s infinite;
    }

    .timeline-card {
      padding: 2.25rem;
    }

    .card-top {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-start;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .company-role-wrap {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 0.35rem;
    }

    .company-name {
      font-size: 1.45rem;
      color: var(--text-primary);
    }

    .role-title {
      font-size: 1.05rem;
      color: var(--accent-cyan);
      font-weight: 600;
    }

    .period-location {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 0.35rem;
    }

    .period-badge {
      font-size: 0.8125rem;
      padding: 0.3rem 0.75rem;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--bg-card-border);
      border-radius: 6px;
      color: var(--text-primary);
    }

    .location-text {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    .project-spotlight {
      padding: 1rem 1.25rem;
      background: rgba(0, 242, 254, 0.04);
      border-left: 3px solid var(--accent-cyan);
      border-radius: 0 8px 8px 0;
      margin-bottom: 1.5rem;
    }

    .spotlight-title {
      font-size: 0.875rem;
      color: var(--text-primary);
      margin-bottom: 0.35rem;
    }

    .spotlight-tag {
      color: var(--accent-cyan);
      font-weight: 700;
      margin-right: 0.5rem;
    }

    .spotlight-desc {
      font-size: 0.875rem;
      color: var(--text-secondary);
      line-height: 1.5;
    }

    .responsibilities-block {
      margin-bottom: 1.75rem;
    }

    .resp-heading {
      font-size: 0.9375rem;
      color: var(--text-primary);
      margin-bottom: 0.75rem;
    }

    .resp-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }

    .resp-item {
      display: flex;
      align-items: flex-start;
      gap: 0.65rem;
      font-size: 0.9rem;
      color: var(--text-secondary);
      line-height: 1.5;
    }

    .resp-icon {
      color: var(--accent-cyan);
      font-weight: 700;
      font-size: 1.1rem;
      line-height: 1.2;
    }

    .exp-tech-stack {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem;
      padding-top: 1.25rem;
      border-top: 1px solid var(--bg-card-border);
    }

    .tech-tag-label {
      font-size: 0.75rem;
      color: var(--text-muted);
      margin-right: 0.25rem;
    }

    .tech-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
    }

    .tech-tag {
      padding: 0.25rem 0.6rem;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid var(--bg-card-border);
      border-radius: 6px;
      font-size: 0.75rem;
      font-family: var(--font-mono);
      color: var(--text-secondary);
    }

    @media (max-width: 768px) {
      .timeline-wrapper {
        padding-left: 1.75rem;
      }
      .timeline-marker {
        left: -1.75rem;
      }
      .card-top {
        flex-direction: column;
      }
      .period-location {
        align-items: flex-start;
      }
      .timeline-card {
        padding: 1.5rem;
      }
    }
  `]
})
export class ExperienceComponent {
  portfolioService = inject(PortfolioService);
}
