import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent {
  skillCategories = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'JavaScript', level: 95, icon: '🟨' },
        { name: 'Python', level: 90, icon: '🐍' },
        { name: 'C/C++', level: 85, icon: '⚙️' },
        { name: 'SQL', level: 88, icon: '🗄️' },
        { name: 'NoSQL (MongoDB)', level: 85, icon: '🍃' }
      ]
    },
    {
      title: 'Frameworks & Libraries',
      skills: [
        { name: 'Angular', level: 90, icon: '🅰️' },
        { name: 'Next.js', level: 92, icon: '⚡' },
        { name: 'React.js', level: 90, icon: '⚛️' },
        { name: 'Node.js', level: 88, icon: '🟢' },
        { name: 'Express.js', level: 85, icon: '🚂' },
        { name: 'Material UI', level: 82, icon: '🎨' },
        { name: 'Redux', level: 80, icon: '🔄' }
      ]
    },
    {
      title: 'AI/ML & Tools',
      skills: [
        { name: 'TensorFlow', level: 75, icon: '🧠' },
        { name: 'LangChain', level: 80, icon: '🔗' },
        { name: 'LangGraph', level: 70, icon: '📊' },
        { name: 'Git/GitHub', level: 95, icon: '📝' },
        { name: 'Docker', level: 75, icon: '🐳' },
        { name: 'AWS', level: 70, icon: '☁️' }
      ]
    }
  ];

  getSkillColor(level: number): string {
    if (level >= 90) return 'bg-green-500';
    if (level >= 80) return 'bg-blue-500';
    if (level >= 70) return 'bg-yellow-500';
    return 'bg-red-500';
  }
}