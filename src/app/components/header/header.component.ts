import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  isScrolled = false;
  isMobileMenuOpen = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    this.isMobileMenuOpen = false;
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  downloadResume() {
    // Create a sample resume PDF content (in a real app, this would be an actual PDF file)
    const resumeContent = `
      YOUR NAME
      Full Stack Developer & UI/UX Designer
      
      CONTACT INFORMATION
      Email: your.email@example.com
      Phone: +1 (555) 123-4567
      Location: San Francisco, CA
      LinkedIn: linkedin.com/in/yourusername
      GitHub: github.com/yourusername
      
      PROFESSIONAL SUMMARY
      Passionate full-stack developer with 5+ years of experience creating 
      beautiful, functional, and user-centered digital experiences. 
      Specialized in Angular, React, Node.js, and cloud technologies.
      
      TECHNICAL SKILLS
      • Frontend: Angular, React, TypeScript, JavaScript, HTML/CSS, Tailwind CSS
      • Backend: Node.js, Express.js, Python, MongoDB, PostgreSQL
      • Tools: Git, Docker, AWS, Figma, VS Code
      • Methodologies: Agile/Scrum, CI/CD, REST APIs
      
      WORK EXPERIENCE
      Senior Full Stack Developer | Tech Solutions Inc. | 2022 - Present
      • Led development of scalable web applications
      • Increased application performance by 40% through optimization
      • Mentored team of 5 developers
      
      Frontend Developer | Digital Agency Co. | 2020 - 2022
      • Built 20+ responsive client websites
      • Reduced page load times by 35%
      • Achieved WCAG 2.1 accessibility compliance
      
      EDUCATION
      Bachelor of Science in Computer Science
      University of Technology, Boston, MA | 2015 - 2019
      Graduated with honors
      
      CERTIFICATIONS
      • Angular Developer Certification (Google)
      • AWS Solutions Architect (Amazon Web Services)
      • UI/UX Design Certification (Design Institute)
    `;

    // Create and download the file
    const blob = new Blob([resumeContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Sarvesh_Pandey_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }
}