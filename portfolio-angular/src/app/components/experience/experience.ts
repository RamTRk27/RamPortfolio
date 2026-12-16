
import {
  Component,
  ElementRef,
  AfterViewInit,
  OnDestroy,
  ViewChild,
  signal
} from '@angular/core';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.css'
})
export class Experience implements AfterViewInit, OnDestroy {

  @ViewChild('experienceSection', { static: true })
  experienceSection!: ElementRef<HTMLElement>;

  isVisible = signal(false);
  expandedExperience = signal<string | null>('inno');

  private observer?: IntersectionObserver;

  experiences = [
    {
      id: 'inno',
      number: '03',
      company: 'InnoDigital Solutions',
      role: '.NET Developer',
      period: 'Aug 2025 – Oct 2026',
      location: 'Hyderabad',
      type: 'Professional Experience',
      summary:
        'Developed and supported financial-services applications and reusable API integration services.',
      projects: [
        {
          name: 'Aditya Birla Money – E-KYC / Re-KYC',
          description:
            'Worked on customer onboarding workflows, application validations, API integrations and Re-KYC interface enhancements.',
          contributions: [
            'Worked on multi-stage E-KYC and Re-KYC workflows using C#, ASP.NET Core MVC and .NET 8.',
            'Implemented application-side validations, service-layer logic and API request/response handling.',
            'Worked on integrations with external services such as DigiLocker, HyperVerge and other financial-service providers.',
            'Contributed to sensitive-data encryption and PDF generation workflows.',
            'Worked on Re-KYC UI changes using Angular and TypeScript.'
          ]
        },
        {
          name: 'SuperQ.Automation',
          description:
            'Reusable integration service for exchanging customer information with external financial platforms.',
          contributions: [
            'Worked on ASP.NET Core Minimal APIs for reusable integration workflows.',
            'Handled request and response mapping for external provider integrations.',
            'Worked with ADO.NET and SQL Server for data operations.',
            'Supported debugging, issue analysis and integration-related fixes.'
          ]
        }
      ],
      technologies: [
        'C#',
        'ASP.NET Core',
        '.NET 8',
        'Minimal API',
        'SQL Server',
        'ADO.NET',
        'Angular',
        'TypeScript',
        'Azure',
        'Postman'
      ]
    },
    {
      id: 'arjun',
      number: '02',
      company: 'Arjun Web Solutions',
      role: '.NET Developer',
      period: 'Aug 2023 – Jul 2025',
      location: 'Hyderabad',
      type: 'Professional Experience',
      summary:
        'Worked on web applications for education and community platforms, focusing on backend functionality and application features.',
      projects: [
        {
          name: 'StormEduGo CRM',
          description:
            'CRM application for overseas education consultancies to manage leads and counselor activities.',
          contributions: [
            'Worked on lead management, counselor allocation and task-tracking features.',
            'Developed CRUD functionality and dynamic form-related features.',
            'Worked with ASP.NET MVC, C#, SQL Server and REST API integrations.',
            'Implemented frontend interactions using JavaScript, jQuery and AJAX.'
          ]
        },
        {
          name: 'GRADA / NARDS',
          description:
            'Community platform with administrative and user-facing application features.',
          contributions: [
            'Worked on CRUD modules, dynamic forms and administrative functionality.',
            'Contributed to payment and email-notification related features.',
            'Worked with ASP.NET MVC, Razor views, C# and SQL Server.'
          ]
        }
      ],
      technologies: [
        'C#',
        'ASP.NET MVC',
        'SQL Server',
        'ADO.NET',
        'JavaScript',
        'jQuery',
        'AJAX',
        'HTML',
        'CSS',
        'Razor'
      ]
    },
    {
      id: 'aceline',
      number: '01',
      company: 'Aceline Tech Solutions',
      role: '.NET Intern',
      period: 'Aug 2022 – Jan 2023',
      location: 'Hyderabad',
      type: 'Internship',
      summary:
        'Built foundational experience in .NET web development, database connectivity and application debugging.',
      projects: [
        {
          name: 'Login & Registration Module',
          description:
            'A foundational web application module developed as part of the internship.',
          contributions: [
            'Worked on login and registration functionality using ASP.NET MVC.',
            'Used ADO.NET for database connectivity and SQL Server operations.',
            'Worked on input validation and debugging application issues.'
          ]
        }
      ],
      technologies: [
        'C#',
        'ASP.NET MVC',
        'ADO.NET',
        'SQL Server',
        'HTML',
        'CSS',
        'JavaScript'
      ]
    }
  ];

  toggleExperience(id: string): void {
    this.expandedExperience.update(current =>
      current === id ? null : id
    );
  }

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.isVisible.set(true);
            this.observer?.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    this.observer.observe(this.experienceSection.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
