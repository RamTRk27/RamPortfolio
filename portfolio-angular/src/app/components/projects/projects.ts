
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  QueryList,
  ViewChildren,
  signal
} from '@angular/core';
import { NgClass } from '@angular/common';

interface Project {
  id: string;
  number: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  visual: string;
  visualLabel: string;
  highlights: string[];
  technologies: string[];
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [NgClass],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects implements AfterViewInit, OnDestroy {

  @ViewChildren('projectCard', { read: ElementRef })
  projectCards!: QueryList<ElementRef<HTMLElement>>;

  expandedProject = signal<string | null>(null);
  revealReady = signal(false);

  private observer?: IntersectionObserver;

  projects: Project[] = [
    {
      id: 'ekyc',
      number: '01',
      category: 'FINTECH / BFSI',
      title: 'E-KYC & Re-KYC Platform',
      subtitle: 'Digital customer onboarding',
      description:
        'An enterprise customer onboarding and re-verification platform supporting multi-stage KYC workflows and integrations with external verification services.',
      visual: 'visual-kyc',
      visualLabel: 'CUSTOMER ONBOARDING',
      highlights: [
        'Developed backend features using C#, ASP.NET Core MVC and .NET 8.',
        'Worked on multi-stage customer onboarding and verification workflows.',
        'Integrated third-party verification and eSign services.',
        'Implemented AES encryption and decryption for sensitive customer information.',
        'Contributed to Re-KYC frontend enhancements using Angular and TypeScript.'
      ],
      technologies: [
        'C#',
        '.NET 8',
        'ASP.NET Core',
        'Angular',
        'SQL Server',
        'Azure'
      ]
    },
    {
      id: 'superq',
      number: '02',
      category: 'API DEVELOPMENT',
      title: 'SuperQ.Automation',
      subtitle: 'Reusable integration services',
      description:
        'A reusable backend integration service designed to facilitate customer-data exchange between external financial systems and internal platforms.',
      visual: 'visual-api',
      visualLabel: 'INTEGRATION FLOW',
      highlights: [
        'Worked on ASP.NET Core Minimal API development.',
        'Developed reusable request and response integration functionality.',
        'Worked on exchange, KRA and client back-office integration workflows.',
        'Implemented API request processing, response handling and error handling.'
      ],
      technologies: [
        'C#',
        'ASP.NET Core',
        'Minimal API',
        'REST API',
        'JSON',
        'SQL Server'
      ]
    },
    {
      id: 'storm',
      number: '03',
      category: 'CRM / WEB APPLICATION',
      title: 'StormEduGo CRM',
      subtitle: 'Education consultancy management',
      description:
        'A CRM platform for overseas education consultancies to manage student leads, counselor assignments, follow-ups and operational activities.',
      visual: 'visual-crm',
      visualLabel: 'CRM OVERVIEW',
      highlights: [
        'Developed lead management and counselor allocation functionality.',
        'Implemented CRUD operations and dynamic forms.',
        'Worked on task tracking and database operations.',
        'Optimized stored procedure-based operations to improve API response performance.'
      ],
      technologies: [
        'C#',
        'ASP.NET MVC',
        'SQL Server',
        'JavaScript',
        'jQuery',
        'AJAX'
      ]
    },
    {
      id: 'grada',
      number: '04',
      category: 'COMMUNITY MANAGEMENT',
      title: 'GRADA / NARDS',
      subtitle: 'Community platform',
      description:
        'A community platform supporting member-related activities, administrative operations, payments and communication.',
      visual: 'visual-community',
      visualLabel: 'COMMUNITY PLATFORM',
      highlights: [
        'Contributed to application development and admin panel functionality.',
        'Worked on payment integration features.',
        'Implemented email notification functionality.',
        'Worked on frontend and backend enhancements.'
      ],
      technologies: [
        'C#',
        'ASP.NET MVC',
        'SQL Server',
        'JavaScript',
        'HTML',
        'CSS'
      ]
    }
  ];

  toggleProject(id: string): void {
    this.expandedProject.update(current =>
      current === id ? null : id
    );
  }

  
  ngAfterViewInit(): void {

    // Skip scroll reveal animations on mobile
    // and when the user prefers reduced motion.
    if (
      typeof window !== 'undefined' &&
      window.matchMedia(
        '(max-width: 767px), (prefers-reduced-motion: reduce)'
      ).matches
    ) {
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    this.revealReady.set(true);

    this.observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -35px 0px'
      }
    );

    this.projectCards.forEach(card => {
      this.observer?.observe(card.nativeElement);
    });
  }


  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
