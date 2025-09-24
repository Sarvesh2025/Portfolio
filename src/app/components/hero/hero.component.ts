import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent {
  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  downloadResume() {
    // Create a sample resume PDF content (in a real app, this would be an actual PDF file)
    const resumeContent = `
      SARVESH PANDEY
      Software Development Engineer & Full Stack Developer
      
      CONTACT INFORMATION
      Email: sarvesh19dev@gmail.com
      Phone: +91-7266857353
      Location: India
      LinkedIn: linkedin.com/in/sarvesh-pandey-19
      GitHub: github.com/SarveshPandey19
      
      PROFESSIONAL SUMMARY
      Passionate Software Development Engineer with expertise in building scalable 
      web applications and AI-powered solutions. Currently pursuing B.Tech in 
      Computer Science from IET with hands-on experience in full-stack development 
      and competitive programming.
      
      TECHNICAL SKILLS
      • Programming Languages: JavaScript, Python, C/C++, SQL, NoSQL (MongoDB)
      • Frameworks: Next.js, React.js, Node.js, Express.js, Material UI, Redux
      • AI/ML: TensorFlow, LangChain, LangGraph, Neural Networks, VectorDBs
      • Tools: Git, GitHub, Docker, AWS, VS Code, Postman, Langsmith
      
      WORK EXPERIENCE
      Software Development Engineer | Kraya AI (MiM-Essay) | Feb 2025 - August 2025
      • Built B2B dashboard serving 200+ businesses with AI-powered sales automation
      • Reduced manual follow-up time by 60% through automated calls and message responses
      • Migrated WhatsApp messaging system from WATI to native API, improving delivery rates by 35%
      
      Web Development Intern | Global EBrand Inc | Oct 2024 - Dec 2024
      • Developed RESTful APIs using NodeJS, optimizing performance and reducing response time by 20%
      • Created dynamic frontend upsell funnel with pre-purchase and post-purchase offers
      • Significantly increased average order value through enhanced user experience
      
      Full Stack Developer | SmartDagg Private Limited | July 2024 - Oct 2024
      • Specialized in creating customized websites for multiple clients
      • Ensured seamless and efficient web solutions tailored to meet diverse client needs
      
      EDUCATION
      B. Tech. - Computer Science and Engineering
      Institute of Engineering and Technology | Nov 2021 - June 2025
      GPA: 7.92
      
      ACHIEVEMENTS
      • Codeforces: Specialist with maximum rating of 1460
      • LeetCode: Knight with maximum rating of 2100
      • CodeChef: 4-Star with maximum rating of 1810
      • Mentor at Fractal (Coding Club): Mentored 200+ students in competitive programming & DSA
      • Google Hashcode 2022: Ranked 3071 in Qualification Round
      • Problem Solving: Solved 2000+ problems on Codeforces, CodeChef, and LeetCode
      
      PROJECTS
      • Campground Master: Full-stack campground application with authentication, CRUD operations, and geocoding
      • ConnectU: Full-stack web app with JWT authentication, photo management, and responsive design
      • AI-Powered B2B Dashboard: Built for Kraya AI with automated follow-up systems and analytics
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