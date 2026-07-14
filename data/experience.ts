export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: 'work' | 'education' | 'achievement';
  description: string[];
  tags: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 'servicenow',
    role: 'Virtual Intern',
    organization: 'ServiceNow',
    period: 'Jun 2026 – Jul 2026',
    type: 'work',
    description: [
      'Completed hands-on development labs on the ServiceNow Now Platform',
      'Covered workflow automation, scripting, and application development',
      'Built custom applications using Now Platform tools and APIs',
    ],
    tags: ['ServiceNow', 'Workflow Automation', 'Scripting'],
  },
  {
    id: 'geu-lead',
    role: 'Backend Engineering Lead',
    organization: 'GEU Tech & Dev Society',
    period: 'Aug 2023 – Present',
    type: 'work',
    description: [
      'Led a 4-member team building campus applications for 1,000+ students',
      'Organized 5+ workshops on Spring Boot, distributed systems, REST APIs, and system design',
      'Enforced structured code reviews and Git-based workflows, improving delivery efficiency by 25%',
      'Coordinated module design and pull-request reviews across team members',
    ],
    tags: ['Leadership', 'Spring Boot', 'System Design', 'Mentoring'],
  },
  {
    id: 'btech',
    role: 'B.Tech Computer Science & Engineering',
    organization: 'Graphic Era University, Dehradun',
    period: 'Jan 2023 – May 2027',
    type: 'education',
    description: [
      'CGPA: 8.9/10.0',
      'Coursework: Data Structures & Algorithms, System Design, Distributed Systems, ML/DL, DBMS',
      'Active member of the Tech & Dev Society; led backend team on multiple college projects',
    ],
    tags: ['CGPA 8.9', 'DSA', 'System Design', 'ML/DL'],
  },
  {
    id: 'class12',
    role: 'Class XII (Senior Secondary)',
    organization: 'School',
    period: '2022',
    type: 'education',
    description: ['Scored 90.8% in Class XII board examinations'],
    tags: ['90.8%'],
  },
  {
    id: 'class10',
    role: 'Class X (Secondary)',
    organization: 'School',
    period: '2020',
    type: 'education',
    description: ['Scored 91.2% in Class X board examinations'],
    tags: ['91.2%'],
  },
  {
    id: 'infosys',
    role: 'Selected — Digital Specialist Engineer (DSE)',
    organization: 'Infosys',
    period: '2026',
    type: 'achievement',
    description: [
      'Selected for Infosys Digital Specialist Engineer role',
      'One of the competitive on-campus placements offered to top engineering students',
    ],
    tags: ['On-Campus Placement', 'Software Engineering'],
  },
];
