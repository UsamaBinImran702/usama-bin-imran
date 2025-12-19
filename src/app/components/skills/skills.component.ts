import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']

})
export class SkillsComponent {
 frontendSkills = [
    'Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'RxJS'
  ];

  backendSkills = [
    '.NET Core', 'C#', 'REST APIs', 'Entity Framework', 'SQL Server', 'Postman'
  ];
}
