import { Component } from '@angular/core';

interface Service {
  icon: string;
  title: string;
  description: string;
  features: string[];
}

interface Benefit {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent {
  services: Service[] = [
    {
      icon: 'fas fa-syringe',
      title: 'Botox Treatments',
      description: 'Reduce fine lines and wrinkles with precision Botox injections. Our extensive nursing background ensures safe, effective treatments with natural-looking results.',
      features: ['Forehead lines', 'Crow\'s feet', 'Frown lines', 'Preventative treatments']
    },
    {
      icon: 'fas fa-magic',
      title: 'Facial Rejuvenation',
      description: 'Comprehensive facial treatments that restore and refresh your appearance using medical-grade techniques and products.',
      features: ['Anti-aging treatments', 'Skin texture improvement', 'Volume restoration', 'Customized treatment plans']
    },
    {
      icon: 'fas fa-user-check',
      title: 'Consultation & Assessment',
      description: 'Thorough evaluation and personalized treatment planning based on your unique needs and aesthetic goals.',
      features: ['Comprehensive facial analysis', 'Treatment planning', 'Safety assessment', 'Follow-up care']
    }
  ];

  benefits: Benefit[] = [
    {
      icon: 'fas fa-shield-alt',
      title: 'Medical Expertise',
      description: '10+ years of nursing experience ensures the highest safety standards and medical knowledge.'
    },
    {
      icon: 'fas fa-eye',
      title: 'Natural Results',
      description: 'Artistic eye combined with medical precision for results that enhance your natural beauty.'
    },
    {
      icon: 'fas fa-hands-helping',
      title: 'Personalized Care',
      description: 'Individual attention and customized treatment plans tailored to your unique needs.'
    },
    {
      icon: 'fas fa-award',
      title: 'Quality Standards',
      description: 'Only premium products and proven techniques backed by extensive medical training.'
    }
  ];

  onServiceClick(serviceName: string): void {
    // Create a simple alert for now - could be enhanced with a modal
    alert(`Learn more about our ${serviceName.toLowerCase()} and how our 10+ years of nursing experience ensures the safest and most effective treatments for your aesthetic goals.`);
  }
}