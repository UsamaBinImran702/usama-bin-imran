import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  
  projects = [
    {
      title: 'MTBC Global Portal',
      description: 'The MTBC Global Portal is an enterprise web application whose development I managed, built using Angular for the frontend, .NET Core for the backend, and SQL Server as the database. The system centralizes the management of employees, administrators, HR operations, and payroll processes, providing secure access, role-based functionality, and efficient data handling across the organization.',
      image: 'assets/Project Images/GlobalPortal.png',
      demoLink: '',
      githubLink: 'https://github.com/yourusername/repo-1'
    },
    {
      title: 'MTBC Training Portal',
      description: 'The MTBC Training Portal is a web application developed using .NET web pages that enables centralized management of organizational training content. The system allows training videos to be organized and assigned based on employee designation and roles. It provides a YouTube-like experience for video management and playback, supporting structured learning, easy navigation, and efficient access to training resources across the organization.',
      image: 'assets/Project Images/trainingport.png',
      demoLink: '',
      githubLink: 'https://github.com/yourusername/repo-2'
    },
    {
      title: 'MTBC Career Portal',
      description: 'This career platform serves as the official job and recruitment portal for MTBC (CareCloud), a healthcare IT company. The portal provides job listings, application status tracking, company information, and candidate profiles. It is designed to support seamless job discovery and career engagement for professionals across multiple regions.',
      image: 'assets/Project Images/MTBCCareerPortal.png',
      demoLink: '',
      githubLink: 'https://github.com/yourusername/repo-2'
    },
    {
      title: 'talkEHR',
      description: 'This web application is built using Angular 14 for the frontend, with a .NET Core–based backend and SQL Server as the database. The system manages doctor and patient records, including detailed medical reports. Interactive charts are used to visualize and analyze healthcare data, supporting efficient tracking and decision-making.',
      image: 'assets/Project Images/takEHR.png',
      demoLink: '',
      githubLink: 'https://github.com/yourusername/repo-3'
    },
    {
      title: 'MTBC Doc Hiring',
      description : 'MTBC Doc Hiring is a web-based HR application developed using ASP.NET Web Pages to automate the hiring process. The system enables candidates and HR staff to submit and manage hiring documents through digital forms, transforming traditional paperwork into a fully paperless, digital workflow. This application improves efficiency, accuracy, and record management throughout the recruitment lifecycle.', 
      image: 'assets/Project Images/HiringDocument.png',
      demoLink: '',
      githubLink: 'https://github.com/yourusername/repo-3'
    }
  ];

}
