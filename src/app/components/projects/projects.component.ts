import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {
  projects = [
    {
      title: 'Campground Master',
      description: 'A user-friendly campground application for searching, creating, reviewing, and rating grounds. Features complete authentication flow with Passport.js, fully functional CRUD routes, image uploads via Cloudinary, and automatic geocoding of ground addresses using Maptiler.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop',
      technologies: ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'Maptiler', 'Cloudinary'],
      features: ['Authentication Flow', 'CRUD Operations', 'Image Uploads', 'Geocoding', 'Reviews & Ratings'],
      githubUrl: 'https://github.com/SarveshPandey19/campground-master',
      liveUrl: 'https://campground-master-demo.herokuapp.com',
      category: 'Full Stack'
    },
    {
      title: 'ConnectU',
      description: 'A full-stack web app for secure user registration, login, and photo uploads, with keyword search and pagination for easy photo management. Features JWT-based authentication, bcrypt-secured passwords, and a responsive design for multi-device use.',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop',
      technologies: ['React.js', 'Redux', 'Material UI', 'MongoDB', 'Express.js'],
      features: ['JWT Authentication', 'Photo Management', 'Search & Pagination', 'Responsive Design', 'Secure Passwords'],
      githubUrl: 'https://github.com/SarveshPandey19/connectu',
      liveUrl: 'https://connectu-demo.netlify.app',
      category: 'Full Stack'
    },
    {
      title: 'AI-Powered B2B Dashboard',
      description: 'Built for Kraya AI, serving 200+ businesses with AI-powered sales automation. Features automated follow-up systems, WhatsApp integration, and performance analytics dashboard.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop',
      technologies: ['Next.js', 'Redux', 'Material UI', 'AWS', 'SQL'],
      features: ['AI Automation', 'WhatsApp Integration', 'Analytics Dashboard', 'Multi-tenant Support'],
      githubUrl: 'https://github.com/SarveshPandey19/kraya-dashboard',
      liveUrl: 'https://kraya-dashboard.com',
      category: 'Full Stack'
    },
    {
      title: 'Dynamic Upsell Funnel',
      description: 'Developed for Global EBrand Inc, featuring pre-purchase and post-purchase offers that enhanced user experience and significantly increased average order value through dynamic frontend implementation.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop',
      technologies: ['React.js', 'Node.js', 'Express.js', 'JavaScript'],
      features: ['Dynamic Offers', 'Pre/Post Purchase', 'Performance Optimization', 'User Experience'],
      githubUrl: 'https://github.com/SarveshPandey19/upsell-funnel',
      liveUrl: 'https://upsell-funnel-demo.com',
      category: 'Frontend'
    },
    {
      title: 'Portfolio Website',
      description: 'A modern, responsive portfolio website built with Angular and Tailwind CSS, showcasing skills, projects, and experience with smooth animations and visitor tracking.',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=500&h=300&fit=crop',
      technologies: ['Angular', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'],
      features: ['Responsive Design', 'Dark/Light Mode', 'Contact Form', 'Visitor Counter', 'Resume Download'],
      githubUrl: 'https://github.com/SarveshPandey19/portfolio',
      liveUrl: 'https://sarveshpandey.dev',
      category: 'Frontend'
    },
    {
      title: 'RESTful API Suite',
      description: 'Developed comprehensive RESTful APIs using NodeJS for retrieving store details with advanced filtering capabilities, optimizing performance and reducing response time by 20%.',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=500&h=300&fit=crop',
      technologies: ['Node.js', 'Express.js', 'SQL', 'Postman', 'Performance Optimization'],
      features: ['RESTful Design', 'Advanced Filtering', 'Performance Optimization', 'Comprehensive Testing'],
      githubUrl: 'https://github.com/SarveshPandey19/restful-api-suite',
      liveUrl: 'https://api-docs.sarveshpandey.dev',
      category: 'Backend'
    }
  ];

  categories = ['All', 'Frontend', 'Backend', 'Full Stack'];
  selectedCategory = 'All';

  get filteredProjects() {
    if (this.selectedCategory === 'All') {
      return this.projects;
    }
    return this.projects.filter(project => project.category === this.selectedCategory);
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  openUrl(url: string) {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}