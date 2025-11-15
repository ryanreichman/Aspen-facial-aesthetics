import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

interface ContactInfo {
  icon: string;
  title: string;
  content: string;
}

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  contactInfo: ContactInfo[] = [
    {
      icon: 'fas fa-phone',
      title: 'Phone',
      content: '(555) 123-4567'
    },
    {
      icon: 'fas fa-envelope',
      title: 'Email',
      content: 'info@aspenfacialaesthetics.com'
    },
    {
      icon: 'fas fa-map-marker-alt',
      title: 'Location',
      content: '123 Wellness Drive\nAspen, CO 81611'
    },
    {
      icon: 'fas fa-clock',
      title: 'Hours',
      content: 'Monday - Friday: 9:00 AM - 6:00 PM\nSaturday: 9:00 AM - 4:00 PM'
    }
  ];

  isSubmitting = false;

  onSubmit(form: NgForm): void {
    if (form.valid) {
      this.isSubmitting = true;

      // Simulate form submission
      setTimeout(() => {
        alert('Thank you for your interest! We will contact you within 24 hours to schedule your consultation.');
        form.reset();
        this.isSubmitting = false;
      }, 2000);
    } else {
      alert('Please fill in all required fields.');
    }
  }
}