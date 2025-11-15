import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  credentials = [
    {
      icon: 'fas fa-graduation-cap',
      title: 'Advanced Nursing Education',
      description: 'Registered Nurse with specialized aesthetic training'
    },
    {
      icon: 'fas fa-certificate',
      title: 'Aesthetic Certifications',
      description: 'Certified in advanced injection techniques and facial anatomy'
    },
    {
      icon: 'fas fa-heart',
      title: 'Patient-Centered Care',
      description: 'Commitment to safety, comfort, and natural-looking results'
    }
  ];
}