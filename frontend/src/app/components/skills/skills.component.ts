import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PortfolioService } from '../../services/portfolio.service';
import { SkillCategory, SkillItem } from '../../models/portfolio.model';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section id="skills" class="section skills-section">
      <!-- Ambient Glow -->
      <div class="ambient-glow ambient-glow-cyan skills-glow"></div>

      <div class="container">
        <!-- Section Header -->
        <div class="section-header">
          <span class="section-tag">Technical Competencies</span>
          <h2 class="section-title">Skills & Technology Arsenal</h2>
          <p class="section-subtitle">
            A comprehensive, battle-tested technology stack refined over 4+ years of building enterprise-grade applications.
          </p>
        </div>

        <!-- Filter & Search Bar -->
        <div class="skills-filter-toolbar">
          <!-- Category Tabs -->
          <div class="category-tabs">
            <button 
              (click)="selectedCategory.set('All')" 
              class="category-tab" 
              [class.active]="selectedCategory() === 'All'">
              All Skills
            </button>
            @for (cat of portfolioService.skills(); track cat.category) {
              <button 
                (click)="selectedCategory.set(cat.category)" 
                class="category-tab" 
                [class.active]="selectedCategory() === cat.category">
                {{ cat.category }}
              </button>
            }
          </div>

          <!-- Search Input -->
          <div class="search-box">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="search-icon">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
            </svg>
            <input 
              type="text" 
              placeholder="Search skill (e.g., C#, Angular, Redis)..." 
              [ngModel]="searchTerm()" 
              (ngModelChange)="searchTerm.set($event)"
              class="search-input"
            />
            @if (searchTerm()) {
              <button (click)="searchTerm.set('')" class="clear-search-btn" aria-label="Clear search">×</button>
            }
          </div>
        </div>

        <!-- Skills Grid Display -->
        <div class="skills-categories-wrapper">
          @for (category of filteredCategories(); track category.category) {
            <div class="skill-category-block glass-card">
              <!-- Category Header -->
              <div class="category-header">
                <div class="cat-title-wrap">
                  <h3 class="cat-title">{{ category.category }}</h3>
                  <span class="cat-count font-mono">{{ category.skills.length }} Skills</span>
                </div>
                <p class="cat-desc">{{ category.description }}</p>
              </div>

              <!-- Skills List in Category -->
              <div class="skills-grid">
                @for (skill of category.skills; track skill.name) {
                  <div class="skill-card" [class.featured]="skill.featured">
                    <div class="skill-card-top">
                      <div class="skill-name-wrap">
                        <span class="skill-name">{{ skill.name }}</span>
                        @if (skill.featured) {
                          <span class="featured-badge font-mono">Core</span>
                        }
                      </div>
                      <span class="skill-level font-mono" [ngClass]="'level-' + skill.level.toLowerCase()">
                        {{ skill.level }}
                      </span>
                    </div>

                    <!-- Progress Bar -->
                    <div class="progress-track">
                      <div class="progress-fill" [style.width.%]="skill.proficiency"></div>
                    </div>

                    <div class="skill-footer font-mono">
                      <span>Proficiency</span>
                      <span class="proficiency-num">{{ skill.proficiency }}%</span>
                    </div>
                  </div>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .skills-section {
      position: relative;
    }

    .skills-glow {
      top: 40%;
      left: -80px;
    }

    .skills-filter-toolbar {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 1.25rem;
      margin-bottom: 2.5rem;
    }

    .category-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .category-tab {
      padding: 0.55rem 1.15rem;
      background: var(--bg-card);
      border: 1px solid var(--bg-card-border);
      border-radius: 9999px;
      color: var(--text-secondary);
      font-size: 0.875rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .category-tab:hover {
      border-color: var(--accent-cyan);
      color: var(--text-primary);
    }

    .category-tab.active {
      background: var(--gradient-accent);
      color: #0a0e17;
      border-color: transparent;
      box-shadow: 0 0 15px rgba(0, 242, 254, 0.3);
      font-weight: 700;
    }

    .search-box {
      position: relative;
      min-width: 280px;
    }

    .search-icon {
      position: absolute;
      left: 1rem;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-muted);
    }

    .search-input {
      width: 100%;
      padding: 0.6rem 2.25rem 0.6rem 2.5rem;
      background: var(--bg-card);
      border: 1px solid var(--bg-card-border);
      border-radius: 9999px;
      color: var(--text-primary);
      font-size: 0.875rem;
      font-family: var(--font-sans);
      outline: none;
      transition: border-color 0.2s ease;
    }

    .search-input:focus {
      border-color: var(--accent-cyan);
    }

    .clear-search-btn {
      position: absolute;
      right: 1rem;
      top: 50%;
      transform: translateY(-50%);
      background: transparent;
      border: none;
      color: var(--text-muted);
      font-size: 1.25rem;
      cursor: pointer;
    }

    /* Category Blocks */
    .skills-categories-wrapper {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .skill-category-block {
      padding: 2rem;
    }

    .category-header {
      margin-bottom: 1.5rem;
    }

    .cat-title-wrap {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 0.35rem;
    }

    .cat-title {
      font-size: 1.35rem;
      color: var(--text-primary);
    }

    .cat-count {
      font-size: 0.75rem;
      padding: 0.2rem 0.6rem;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 6px;
      color: var(--accent-cyan);
    }

    .cat-desc {
      font-size: 0.875rem;
      color: var(--text-secondary);
    }

    .skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 1.25rem;
    }

    .skill-card {
      padding: 1.15rem;
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--bg-card-border);
      border-radius: 0.85rem;
      transition: all 0.25s ease;
    }

    .skill-card:hover {
      background: rgba(255, 255, 255, 0.04);
      border-color: var(--accent-cyan);
      transform: translateY(-2px);
    }

    .skill-card.featured {
      border-color: rgba(0, 242, 254, 0.3);
      background: rgba(0, 242, 254, 0.03);
    }

    .skill-card-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.75rem;
    }

    .skill-name-wrap {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .skill-name {
      font-weight: 700;
      font-size: 0.9375rem;
      color: var(--text-primary);
    }

    .featured-badge {
      font-size: 0.65rem;
      padding: 0.1rem 0.4rem;
      background: rgba(0, 242, 254, 0.15);
      color: var(--accent-cyan);
      border-radius: 4px;
      font-weight: 700;
    }

    .skill-level {
      font-size: 0.75rem;
      font-weight: 600;
    }

    .level-expert { color: #34d399; }
    .level-advanced { color: #60a5fa; }
    .level-proficient { color: #c084fc; }

    .progress-track {
      height: 6px;
      background: rgba(255, 255, 255, 0.08);
      border-radius: 9999px;
      overflow: hidden;
      margin-bottom: 0.6rem;
    }

    .progress-fill {
      height: 100%;
      background: var(--gradient-accent);
      border-radius: 9999px;
      transition: width 1s ease;
    }

    .skill-footer {
      display: flex;
      justify-content: space-between;
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    .proficiency-num {
      color: var(--text-primary);
      font-weight: 600;
    }

    @media (max-width: 768px) {
      .skills-filter-toolbar {
        flex-direction: column;
        align-items: stretch;
      }
      .search-box {
        width: 100%;
      }
    }
  `]
})
export class SkillsComponent {
  portfolioService = inject(PortfolioService);

  selectedCategory = signal<string>('All');
  searchTerm = signal<string>('');

  filteredCategories = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    const cat = this.selectedCategory();
    const categories = this.portfolioService.skills();

    return categories
      .map(category => {
        // Filter by category
        if (cat !== 'All' && category.category !== cat) {
          return null;
        }

        // Filter skills inside by search term
        const matchingSkills = category.skills.filter(s =>
          s.name.toLowerCase().includes(term) ||
          s.level.toLowerCase().includes(term)
        );

        if (matchingSkills.length === 0 && term !== '') {
          return null;
        }

        return {
          ...category,
          skills: matchingSkills
        };
      })
      .filter((c): c is SkillCategory => c !== null);
  });
}
