import { Component, inject, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../services/theme.service';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="navbar-wrapper" [class.scrolled]="isScrolled()">
      <div class="container navbar-container">
        <!-- Brand Logo -->
        <a href="#hero" class="brand-logo">
          <div class="logo-box">
            <span class="logo-letters">NP</span>
          </div>
          <div class="brand-text">
            <span class="brand-name">Nilima Patil</span>
            <span class="brand-role">.NET & Angular Lead</span>
          </div>
        </a>

        <!-- Desktop Navigation Links -->
        <nav class="nav-links">
          <a href="#about" class="nav-link">About</a>
          <a href="#skills" class="nav-link">Skills</a>
          <a href="#experience" class="nav-link">Experience</a>
          <a href="#projects" class="nav-link">Projects</a>
          <a href="#api-tester" class="nav-link">API Hub</a>
          <a href="#contact" class="nav-link">Contact</a>
        </nav>

        <!-- Right Action Controls -->
        <div class="nav-actions">
          <!-- Live Status Indicator -->
          <div class="status-indicator" title="Open to Senior Full Stack & Lead Roles">
            <span class="status-dot"></span>
            <span class="status-label">Available for Hire</span>
          </div>

          <!-- Theme Toggle Button -->
          <button (click)="themeService.toggleTheme()" class="theme-toggle-btn" [attr.aria-label]="themeService.isDarkMode() ? 'Switch to Light Mode' : 'Switch to Dark Mode'">
            @if (themeService.isDarkMode()) {
              <!-- Sun Icon -->
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="4"/>
                <path d="M12 2v2"/>
                <path d="M12 20v2"/>
                <path d="m4.93 4.93 1.41 1.41"/>
                <path d="m17.66 17.66 1.41 1.41"/>
                <path d="M2 12h2"/>
                <path d="M20 12h2"/>
                <path d="m6.34 17.66-1.41 1.41"/>
                <path d="m19.07 4.93-1.41 1.41"/>
              </svg>
            } @else {
              <!-- Moon Icon -->
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
              </svg>
            }
          </button>

          <!-- Hire Me CTA -->
          <a href="#contact" class="btn btn-primary nav-cta">Let's Connect</a>

          <!-- Mobile Menu Toggle Button -->
          <button class="mobile-menu-btn" (click)="toggleMobileMenu()" aria-label="Toggle Navigation Menu">
            <svg *ngIf="!mobileMenuOpen()" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>
            </svg>
            <svg *ngIf="mobileMenuOpen()" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Dropdown Menu -->
      <div class="mobile-dropdown" [class.open]="mobileMenuOpen()">
        <nav class="mobile-nav-links">
          <a href="#about" class="mobile-nav-link" (click)="closeMobileMenu()">About</a>
          <a href="#skills" class="mobile-nav-link" (click)="closeMobileMenu()">Skills Matrix</a>
          <a href="#experience" class="mobile-nav-link" (click)="closeMobileMenu()">Experience</a>
          <a href="#projects" class="mobile-nav-link" (click)="closeMobileMenu()">Featured Projects</a>
          <a href="#api-tester" class="mobile-nav-link" (click)="closeMobileMenu()">Live API Hub</a>
          <a href="#contact" class="mobile-nav-link" (click)="closeMobileMenu()">Contact Me</a>
          <a href="#contact" class="btn btn-primary" style="margin-top: 1rem;" (click)="closeMobileMenu()">Let's Connect</a>
        </nav>
      </div>
    </header>
  `,
  styles: [`
    .navbar-wrapper {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: var(--nav-height);
      z-index: 1000;
      transition: all 0.3s ease;
      background: transparent;
    }

    .navbar-wrapper.scrolled {
      background: var(--bg-glass);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-bottom: 1px solid var(--bg-card-border);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    }

    .navbar-container {
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .brand-logo {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      text-decoration: none;
    }

    .logo-box {
      width: 42px;
      height: 42px;
      border-radius: 12px;
      background: var(--gradient-accent);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 0 15px rgba(0, 242, 254, 0.3);
      transition: transform 0.3s ease;
    }

    .logo-box:hover {
      transform: rotate(5deg) scale(1.05);
    }

    .logo-letters {
      color: #0a0e17;
      font-weight: 800;
      font-size: 1.15rem;
      letter-spacing: -0.05em;
      font-family: var(--font-heading);
    }

    .brand-text {
      display: flex;
      flex-direction: column;
    }

    .brand-name {
      font-weight: 700;
      font-size: 1.05rem;
      color: var(--text-primary);
      line-height: 1.2;
    }

    .brand-role {
      font-size: 0.75rem;
      color: var(--text-muted);
      font-family: var(--font-mono);
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 1.75rem;
    }

    .nav-link {
      color: var(--text-secondary);
      text-decoration: none;
      font-size: 0.9375rem;
      font-weight: 500;
      position: relative;
      transition: color 0.2s ease;
    }

    .nav-link:hover {
      color: var(--accent-cyan);
    }

    .nav-link::after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      width: 0%;
      height: 2px;
      background: var(--accent-cyan);
      transition: width 0.25s ease;
    }

    .nav-link:hover::after {
      width: 100%;
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .status-indicator {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.35rem 0.75rem;
      background: rgba(16, 185, 129, 0.1);
      border: 1px solid rgba(16, 185, 129, 0.25);
      border-radius: 9999px;
    }

    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #10b981;
      box-shadow: 0 0 10px #10b981;
      animation: pulse-dot 2s infinite;
    }

    @keyframes pulse-dot {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.4; transform: scale(0.85); }
    }

    .status-label {
      font-size: 0.75rem;
      font-weight: 600;
      color: #34d399;
    }

    .theme-toggle-btn {
      background: var(--bg-card);
      border: 1px solid var(--bg-card-border);
      color: var(--text-primary);
      width: 40px;
      height: 40px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .theme-toggle-btn:hover {
      border-color: var(--accent-cyan);
      color: var(--accent-cyan);
    }

    .nav-cta {
      padding: 0.6rem 1.25rem;
      font-size: 0.875rem;
    }

    .mobile-menu-btn {
      display: none;
      background: transparent;
      border: none;
      color: var(--text-primary);
      cursor: pointer;
    }

    .mobile-dropdown {
      display: none;
    }

    @media (max-width: 960px) {
      .nav-links, .status-indicator, .nav-cta {
        display: none;
      }
      .mobile-menu-btn {
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .mobile-dropdown {
        display: block;
        position: absolute;
        top: var(--nav-height);
        left: 0;
        right: 0;
        background: var(--bg-primary);
        border-bottom: 1px solid var(--bg-card-border);
        padding: 1.5rem;
        transform: translateY(-120%);
        transition: transform 0.3s ease;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
      }
      .mobile-dropdown.open {
        transform: translateY(0);
      }
      .mobile-nav-links {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
      }
      .mobile-nav-link {
        color: var(--text-primary);
        font-size: 1.1rem;
        font-weight: 600;
        text-decoration: none;
      }
    }
  `]
})
export class NavbarComponent {
  themeService = inject(ThemeService);
  portfolioService = inject(PortfolioService);

  isScrolled = signal<boolean>(false);
  mobileMenuOpen = signal<boolean>(false);

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled.set(window.scrollY > 20);
  }

  toggleMobileMenu() {
    this.mobileMenuOpen.update(v => !v);
  }

  closeMobileMenu() {
    this.mobileMenuOpen.set(false);
  }
}
