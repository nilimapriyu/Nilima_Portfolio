import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="footer-wrapper">
      <div class="container">
        <!-- Footer Main Grid -->
        <div class="footer-grid">
          <!-- Column 1: Brand & Bio -->
          <div class="footer-brand">
            <div class="brand-logo">
              <div class="logo-box">
                <span class="logo-letters">NP</span>
              </div>
              <span class="brand-name">Nilima Patil</span>
            </div>
            <p class="footer-bio">
              Enterprise Full Stack .NET Developer with 4+ years of expertise in high-throughput C# microservices, Angular SPAs, Redis caching, and Azure cloud solutions.
            </p>
            <div class="tech-badge-pills">
              <span class="pill font-mono">.NET 10 / C#</span>
              <span class="pill font-mono">Angular 17+</span>
              <span class="pill font-mono">SQL Server</span>
              <span class="pill font-mono">Azure</span>
            </div>
          </div>

          <!-- Column 2: Navigation Links -->
          <div class="footer-links-col">
            <h4 class="footer-col-title font-mono">Navigation</h4>
            <ul class="footer-links-list">
              <li><a href="#hero" class="footer-link">Home / Overview</a></li>
              <li><a href="#about" class="footer-link">About Architecture</a></li>
              <li><a href="#skills" class="footer-link">Technical Skills</a></li>
              <li><a href="#experience" class="footer-link">Career Experience</a></li>
              <li><a href="#projects" class="footer-link">Enterprise Projects</a></li>
              <li><a href="#api-tester" class="footer-link">Live API Explorer</a></li>
            </ul>
          </div>

          <!-- Column 3: Contact & Direct Connect -->
          <div class="footer-links-col">
            <h4 class="footer-col-title font-mono">Direct Connect</h4>
            <div class="contact-details">
              <div class="c-item">
                <span class="c-lbl">Email:</span>
                <a href="mailto:pnilima2909@gmail.com" class="c-val">pnilima2909&#64;gmail.com</a>
              </div>
              <div class="c-item">
                <span class="c-lbl">Phone:</span>
                <a href="tel:7020532909" class="c-val">+91 7020532909</a>
              </div>
              <div class="c-item">
                <span class="c-lbl">Availability:</span>
                <span class="c-val text-green">🟢 Open for Senior Full Stack Roles</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer Bottom Bar -->
        <div class="footer-bottom">
          <div class="copyright font-mono">
            &copy; {{ currentYear }} Nilima Patil. All rights reserved. Built with Angular & .NET Core.
          </div>

          <button (click)="scrollToTop()" class="back-to-top-btn" title="Back to Top">
            <span>Back to Top</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="m18 15-6-6-6 6"/>
            </svg>
          </button>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer-wrapper {
      background: var(--bg-secondary);
      border-top: 1px solid var(--bg-card-border);
      padding: 4.5rem 0 2.5rem 0;
      position: relative;
    }

    .footer-grid {
      display: grid;
      grid-template-columns: 1.4fr 0.8fr 1fr;
      gap: 3rem;
      margin-bottom: 3.5rem;
    }

    .footer-brand {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .brand-logo {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .logo-box {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      background: var(--gradient-accent);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .logo-letters {
      color: #0a0e17;
      font-weight: 800;
      font-size: 1rem;
    }

    .brand-name {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--text-primary);
    }

    .footer-bio {
      font-size: 0.9rem;
      color: var(--text-secondary);
      line-height: 1.6;
      max-width: 440px;
    }

    .tech-badge-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
    }

    .pill {
      font-size: 0.75rem;
      padding: 0.2rem 0.6rem;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 6px;
      color: var(--text-muted);
    }

    .footer-col-title {
      font-size: 0.875rem;
      color: var(--accent-cyan);
      margin-bottom: 1.25rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }

    .footer-links-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .footer-link {
      color: var(--text-secondary);
      text-decoration: none;
      font-size: 0.9rem;
      transition: color 0.2s ease;
    }

    .footer-link:hover {
      color: var(--accent-cyan);
    }

    .contact-details {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }

    .c-item {
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
    }

    .c-lbl {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    .c-val {
      font-size: 0.9375rem;
      color: var(--text-primary);
      text-decoration: none;
    }

    .c-val:hover {
      color: var(--accent-cyan);
    }

    .text-green {
      color: #34d399;
      font-weight: 600;
      font-size: 0.85rem;
    }

    .footer-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 2rem;
      border-top: 1px solid var(--bg-card-border);
    }

    .copyright {
      font-size: 0.8125rem;
      color: var(--text-muted);
    }

    .back-to-top-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      background: var(--bg-card);
      border: 1px solid var(--bg-card-border);
      color: var(--text-secondary);
      padding: 0.45rem 0.85rem;
      border-radius: 8px;
      font-size: 0.8125rem;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .back-to-top-btn:hover {
      border-color: var(--accent-cyan);
      color: var(--accent-cyan);
      transform: translateY(-2px);
    }

    @media (max-width: 960px) {
      .footer-grid {
        grid-template-columns: 1fr;
        gap: 2.5rem;
      }
      .footer-bottom {
        flex-direction: column;
        gap: 1rem;
        text-align: center;
      }
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
