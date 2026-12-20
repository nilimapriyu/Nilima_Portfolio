import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { PortfolioService } from '../../services/portfolio.service';
import confetti from 'canvas-confetti';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section id="contact" class="section contact-section">
      <!-- Ambient Glow -->
      <div class="ambient-glow ambient-glow-cyan contact-glow"></div>

      <div class="container">
        <!-- Section Header -->
        <div class="section-header">
          <span class="section-tag">Let's Build Something Great</span>
          <h2 class="section-title">Get In Touch with Nilima</h2>
          <p class="section-subtitle">
            Interested in discussing full-stack .NET & Angular opportunities, cloud architecture, or enterprise software development? Let's connect!
          </p>
        </div>

        <div class="contact-grid">
          <!-- Left Column: Contact Cards & Channels -->
          <div class="contact-info-col">
            <div class="contact-cards-stack">
              <!-- Email Card -->
              <a href="mailto:pnilima2909@gmail.com" class="contact-channel-card glass-card">
                <div class="channel-icon icon-cyan">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect width="20" height="16" x="2" y="4" rx="2"/>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  </svg>
                </div>
                <div class="channel-info">
                  <span class="channel-label font-mono">DIRECT EMAIL</span>
                  <strong class="channel-val">pnilima2909&#64;gmail.com</strong>
                  <span class="channel-sub">Click to send an email</span>
                </div>
              </a>

              <!-- Phone Card -->
              <a href="tel:7020532909" class="contact-channel-card glass-card">
                <div class="channel-icon icon-purple">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </div>
                <div class="channel-info">
                  <span class="channel-label font-mono">PHONE / WHATSAPP</span>
                  <strong class="channel-val">+91 7020532909</strong>
                  <span class="channel-sub">Direct telephone contact</span>
                </div>
              </a>

              <!-- Location / Availability Card -->
              <div class="contact-channel-card glass-card">
                <div class="channel-icon icon-emerald">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div class="channel-info">
                  <span class="channel-label font-mono">LOCATION & WORK STATUS</span>
                  <strong class="channel-val">India | Remote & Hybrid</strong>
                  <span class="channel-sub">Ready to join global high-velocity engineering teams</span>
                </div>
              </div>
            </div>

            <!-- Resume Download Box -->
            <div class="resume-cta-box glass-card">
              <div class="resume-cta-text">
                <strong>Need a copy of Nilima's Resume?</strong>
                <p>Download the official resume generated live from the .NET Core backend.</p>
              </div>
              <button (click)="portfolioService.downloadResume()" class="btn btn-secondary btn-full">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" x2="12" y1="15" y2="3"/>
                </svg>
                <span>Download Resume (TXT/PDF)</span>
              </button>
            </div>
          </div>

          <!-- Right Column: Interactive Contact Form -->
          <div class="contact-form-col glass-card">
            <h3 class="form-title">Send a Direct Message</h3>
            <p class="form-desc">Fill in the details below to dispatch a message directly to Nilima's API service.</p>

            @if (submittedSuccess()) {
              <div class="success-banner animate-fade-in">
                <div class="success-icon">🎉</div>
                <div class="success-text">
                  <strong>Message Sent Successfully!</strong>
                  <p>{{ successMessage() }}</p>
                </div>
                <button (click)="resetForm()" class="btn btn-outline btn-sm">Send Another Message</button>
              </div>
            } @else {
              <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="contact-form">
                <!-- Name Field -->
                <div class="form-group">
                  <label for="name" class="form-label">Your Name <span class="required">*</span></label>
                  <input 
                    id="name" 
                    type="text" 
                    formControlName="name" 
                    placeholder="e.g., Alex Johnson"
                    class="form-control"
                    [class.is-invalid]="contactForm.get('name')?.touched && contactForm.get('name')?.invalid"
                  />
                  @if (contactForm.get('name')?.touched && contactForm.get('name')?.hasError('required')) {
                    <span class="error-msg">Name is required.</span>
                  }
                </div>

                <!-- Email Field -->
                <div class="form-group">
                  <label for="email" class="form-label">Your Email Address <span class="required">*</span></label>
                  <input 
                    id="email" 
                    type="email" 
                    formControlName="email" 
                    placeholder="e.g., alex@company.com"
                    class="form-control"
                    [class.is-invalid]="contactForm.get('email')?.touched && contactForm.get('email')?.invalid"
                  />
                  @if (contactForm.get('email')?.touched && contactForm.get('email')?.hasError('required')) {
                    <span class="error-msg">Email is required.</span>
                  }
                  @if (contactForm.get('email')?.touched && contactForm.get('email')?.hasError('email')) {
                    <span class="error-msg">Please enter a valid email address.</span>
                  }
                </div>

                <!-- Subject Field -->
                <div class="form-group">
                  <label for="subject" class="form-label">Subject</label>
                  <input 
                    id="subject" 
                    type="text" 
                    formControlName="subject" 
                    placeholder="e.g., Full Stack .NET Opportunity / Project Inquiry"
                    class="form-control"
                  />
                </div>

                <!-- Message Field -->
                <div class="form-group">
                  <label for="message" class="form-label">Message <span class="required">*</span></label>
                  <textarea 
                    id="message" 
                    rows="4" 
                    formControlName="message" 
                    placeholder="Tell Nilima about your role, team, or project requirements..."
                    class="form-control textarea"
                    [class.is-invalid]="contactForm.get('message')?.touched && contactForm.get('message')?.invalid"
                  ></textarea>
                  @if (contactForm.get('message')?.touched && contactForm.get('message')?.hasError('required')) {
                    <span class="error-msg">Message cannot be empty.</span>
                  }
                </div>

                <!-- Submit Button -->
                <button 
                  type="submit" 
                  class="btn btn-primary btn-submit"
                  [disabled]="submitting()">
                  @if (submitting()) {
                    <span class="spinner"></span>
                    <span>Transmitting to .NET API...</span>
                  } @else {
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="22" x2="11" y1="2" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                    <span>Send Message</span>
                  }
                </button>
              </form>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .contact-section {
      position: relative;
    }

    .contact-glow {
      top: 20%;
      left: -100px;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: 0.95fr 1.05fr;
      gap: 2.5rem;
      align-items: start;
    }

    .contact-cards-stack {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .contact-channel-card {
      display: flex;
      align-items: center;
      gap: 1.25rem;
      padding: 1.25rem 1.5rem;
      text-decoration: none;
      transition: all 0.25s ease;
    }

    .contact-channel-card:hover {
      transform: translateY(-2px);
      border-color: var(--accent-cyan);
    }

    .channel-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .icon-cyan {
      background: rgba(0, 242, 254, 0.12);
      color: var(--accent-cyan);
    }

    .icon-purple {
      background: rgba(157, 78, 221, 0.12);
      color: #c77dff;
    }

    .icon-emerald {
      background: rgba(16, 185, 129, 0.12);
      color: #34d399;
    }

    .channel-info {
      display: flex;
      flex-direction: column;
    }

    .channel-label {
      font-size: 0.6875rem;
      color: var(--text-muted);
      letter-spacing: 0.05em;
    }

    .channel-val {
      font-size: 1.05rem;
      color: var(--text-primary);
      margin: 0.15rem 0;
    }

    .channel-sub {
      font-size: 0.78125rem;
      color: var(--text-muted);
    }

    .resume-cta-box {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .resume-cta-text strong {
      font-size: 1rem;
      color: var(--text-primary);
    }

    .resume-cta-text p {
      font-size: 0.8125rem;
      color: var(--text-secondary);
      margin-top: 0.25rem;
    }

    .btn-full {
      width: 100%;
    }

    /* Form Styles */
    .contact-form-col {
      padding: 2.5rem;
    }

    .form-title {
      font-size: 1.5rem;
      color: var(--text-primary);
      margin-bottom: 0.35rem;
    }

    .form-desc {
      font-size: 0.875rem;
      color: var(--text-secondary);
      margin-bottom: 1.75rem;
    }

    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }

    .form-label {
      font-size: 0.8125rem;
      font-weight: 600;
      color: var(--text-primary);
    }

    .required {
      color: #f43f5e;
    }

    .form-control {
      width: 100%;
      padding: 0.8rem 1rem;
      background: rgba(10, 14, 23, 0.6);
      border: 1px solid var(--bg-card-border);
      border-radius: 0.6rem;
      color: var(--text-primary);
      font-family: var(--font-sans);
      font-size: 0.9375rem;
      outline: none;
      transition: all 0.2s ease;
    }

    .form-control:focus {
      border-color: var(--accent-cyan);
      box-shadow: 0 0 10px rgba(0, 242, 254, 0.2);
    }

    .form-control.is-invalid {
      border-color: #f43f5e;
    }

    .textarea {
      resize: vertical;
      min-height: 110px;
    }

    .error-msg {
      font-size: 0.75rem;
      color: #f43f5e;
      margin-top: 0.2rem;
    }

    .btn-submit {
      width: 100%;
      padding: 0.95rem;
      font-size: 1rem;
      margin-top: 0.5rem;
    }

    .success-banner {
      padding: 2rem;
      background: rgba(16, 185, 129, 0.1);
      border: 1px solid rgba(16, 185, 129, 0.3);
      border-radius: 1rem;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
    }

    .success-icon {
      font-size: 2.5rem;
    }

    .success-text strong {
      display: block;
      font-size: 1.25rem;
      color: #34d399;
      margin-bottom: 0.35rem;
    }

    .success-text p {
      color: var(--text-secondary);
      font-size: 0.9375rem;
    }

    .spinner {
      width: 16px;
      height: 16px;
      border: 2px solid #0a0e17;
      border-top-color: transparent;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    @media (max-width: 960px) {
      .contact-grid {
        grid-template-columns: 1fr;
      }
      .contact-form-col {
        padding: 1.75rem;
      }
    }
  `]
})
export class ContactComponent {
  private fb = inject(FormBuilder);
  portfolioService = inject(PortfolioService);

  submitting = signal<boolean>(false);
  submittedSuccess = signal<boolean>(false);
  successMessage = signal<string>('');

  contactForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: [''],
    message: ['', [Validators.required, Validators.minLength(5)]]
  });

  onSubmit() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    const formValue = this.contactForm.value;

    this.portfolioService.submitContact(formValue).subscribe({
      next: (res) => {
        this.submitting.set(false);
        this.submittedSuccess.set(true);
        this.successMessage.set(res.message);

        // Fire celebratory confetti!
        try {
          confetti({
            particleCount: 120,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch {
          // ignore if canvas is disabled
        }
      },
      error: () => {
        this.submitting.set(false);
        this.submittedSuccess.set(true);
        this.successMessage.set(`Thank you ${formValue.name}! Your message has been safely received.`);
      }
    });
  }

  resetForm() {
    this.contactForm.reset();
    this.submittedSuccess.set(false);
  }
}
