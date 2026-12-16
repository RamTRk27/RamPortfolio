
import {
  Component,
  ElementRef,
  AfterViewInit,
  OnDestroy,
  ViewChild,
  signal
} from '@angular/core';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills implements AfterViewInit, OnDestroy {

  @ViewChild('skillsSection', { static: true })
  skillsSection!: ElementRef<HTMLElement>;

  isVisible = signal(false);

  skillGroups = [
    {
      number: '01',
      title: 'Backend Development',
      subtitle: 'The foundation of my development work',
      skills: [
        {
          name: 'C#',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg',
          detail: 'Used for application logic, validations and business workflows.'
        },
        {
          name: 'ASP.NET Core',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dotnetcore/dotnetcore-original.svg',
          detail: 'Worked on MVC applications, backend services and integrations.'
        },
        {
          name: '.NET 8',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dotnetcore/dotnetcore-original.svg',
          detail: 'Used in enterprise application and API development.'
        },
        {
          name: 'Web API',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dotnetcore/dotnetcore-original.svg',
          detail: 'Developed and integrated REST endpoints using HTTP methods.'
        },
        {
          name: 'ADO.NET',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dot-net/dot-net-original.svg',
          detail: 'Used for database connectivity and data operations.'
        },
        {
          name: 'LINQ',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg',
          detail: 'Used to query and transform application data.'
        }
      ]
    },
    {
      number: '02',
      title: 'Frontend Development',
      subtitle: 'Building responsive user experiences',
      skills: [
        {
          name: 'Angular',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angular/angular-original.svg',
          detail: 'Currently building standalone components, services and API-connected interfaces.'
        },
        {
          name: 'TypeScript',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
          detail: 'Using typed classes, interfaces and component logic in Angular.'
        },
        {
          name: 'JavaScript',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
          detail: 'Used for frontend functionality and interactive behaviour.'
        },
        {
          name: 'HTML5',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
          detail: 'Structuring application pages and reusable UI elements.'
        },
        {
          name: 'CSS3',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
          detail: 'Styling responsive layouts and interactive components.'
        },
        {
          name: 'jQuery',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jquery/jquery-original.svg',
          detail: 'Used for DOM interactions and AJAX-based functionality.'
        }
      ]
    },
    {
      number: '03',
      title: 'Database Development',
      subtitle: 'Working with relational data',
      skills: [
        {
          name: 'SQL Server',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-plain.svg',
          detail: 'Worked with relational databases and application data.'
        },
        {
          name: 'Stored Procedures',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-plain.svg',
          detail: 'Used stored procedures for database operations and application workflows.'
        },
        {
          name: 'SQL Queries',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
          detail: 'Worked with queries, joins and data retrieval.'
        }
      ]
    },
    {
      number: '04',
      title: 'Cloud & Developer Tools',
      subtitle: 'Deployment, testing and collaboration',
      skills: [
        {
          name: 'Azure App Service',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg',
          detail: 'Hands-on exposure to application deployment and configuration.'
        },
        {
          name: 'Git',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
          detail: 'Used for source control and managing code changes.'
        },
        {
          name: 'Postman',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg',
          detail: 'Used to test APIs, requests and responses.'
        },
        {
          name: 'Visual Studio',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/visualstudio/visualstudio-original.svg',
          detail: 'Used for .NET application development and debugging.'
        }
      ]
    }
  ];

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

    this.observer.observe(this.skillsSection.nativeElement);
  }

  private observer?: IntersectionObserver;

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
