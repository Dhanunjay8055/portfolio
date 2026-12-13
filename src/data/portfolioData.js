export const portfolioData = {
  brand: {
    logoText: 'Dhananjay',
    accentDot: '.',
  },
  personal: {
    name: 'Yadla Dhananjay',
    role: 'Java & Python Full-Stack Developer (Fresher)',
    location: 'Vijayawada, Andhra Pradesh, India',
    statusBadge: 'Open to Full-Stack & Backend Internships / Fresher Roles',
    headline: 'Java & Python Full-Stack Developer | Building Scalable Web Apps & Backend Systems',
    valueProposition:
      'Computer Science student crafting reliable REST APIs with Spring Boot & Django and clean, responsive interfaces with React & Vite.',
    bio: 'B.Tech Computer Science & Engineering student at Andhra Loyola Institute of Engineering and Technology (ALIET), Vijayawada (Diploma in CSE, 2026). Focused on Java, Spring Boot, Python, React, and Data Structures & Algorithms. Passionate about building practical web platforms and teaching Java programming in Telugu.',
    email: 'dhanunjayyadla00@gmail.com',
    github: 'https://github.com/Dhanunjay8055',
    linkedin: 'https://www.linkedin.com/in/dhananjay-yadla-322a14323/',
    youtube: 'https://www.youtube.com/@buildwithdhanunjay',
    resumeUrl: '/resume.pdf',
    formspreeEndpoint: '',
  },
  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ],
  terminalSnippet: {
    filename: 'DeveloperProfile.java',
    lines: [
      { type: 'comment', text: '// Yadla Dhananjay — Full-Stack Engineer' },
      { type: 'code', text: 'public record Engineer(String name, String city) {' },
      { type: 'code', text: '  static final String[] STACK = {' },
      { type: 'string', text: '    "Java", "Spring Boot", "Python", "Django", "React"' },
      { type: 'code', text: '  };' },
      { type: 'code', text: '  boolean openToWork() { return true; }' },
      { type: 'code', text: '}' },
    ],
    command: 'mvn spring-boot:run && npm run dev',
    output: 'Ready on Vijayawada, IN — Building scalable systems.',
  },
  aboutHighlights: [
    {
      title: 'Backend Engineering',
      description:
        'Designing structured REST APIs, database schemas, and business logic with Java, Spring Boot, Hibernate, Python, and Django.',
    },
    {
      title: 'Modern Frontend',
      description:
        'Building fast, accessible, responsive user interfaces using React, Vite, JavaScript (ES6+), and Tailwind CSS.',
    },
    {
      title: 'CS Fundamentals & Teaching',
      description:
        'Strong grounding in DSA, DBMS, OS, and Computer Networks, while teaching beginner-friendly Java programming in Telugu.',
    },
  ],
  skillCategories: [
    {
      id: 'backend',
      title: 'Backend',
      icon: 'Server',
      accent: 'indigo',
      description: 'Server-side architectures, ORM persistence, and RESTful API design.',
      skills: ['Java', 'Spring Boot', 'Hibernate', 'Python', 'Django', 'REST APIs'],
    },
    {
      id: 'frontend',
      title: 'Frontend',
      icon: 'Layout',
      accent: 'emerald',
      description: 'Component-driven interfaces with modern styling and fast build tooling.',
      skills: ['React', 'Vite', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS'],
    },
    {
      id: 'database-cloud',
      title: 'Database & Cloud',
      icon: 'Database',
      accent: 'indigo',
      description: 'Relational data modeling, containerization, and cloud deployment.',
      skills: ['MySQL', 'Docker', 'Microsoft Azure', 'Vercel'],
    },
    {
      id: 'core-cs',
      title: 'Core CS & Tools',
      icon: 'Cpu',
      accent: 'emerald',
      description: 'Foundational computer science principles and daily engineering workflow.',
      skills: ['DSA', 'DBMS', 'OS', 'Computer Networks', 'Git & GitHub'],
    },
  ],
  projects: [
    {
      id: 'mockvedas',
      title: 'MockVedas',
      subtitle: 'mockvedas.in',
      category: 'Full-Stack Web App',
      description:
        'Online mock test and practice exam platform built with React & Vite for SSC, Railway, and Banking aspirants, featuring timed assessments, exam-focused practice flows, and a fast responsive interface.',
      impact: 'Built for competitive exam aspirants preparing for SSC, Railway & Banking exams.',
      tech: ['React', 'Vite', 'Tailwind CSS', 'JavaScript', 'Vercel'],
      liveUrl: 'https://mockvedas.in',
      githubUrl: 'https://github.com/Dhanunjay8055/mockvedas',
      featured: true,
    },
    {
      id: 'plantxpert',
      title: 'PlantXpert',
      subtitle: 'ML + Java Application',
      category: 'ML & Java',
      description:
        'Machine Learning and Java-based plant analysis application designed to assist with plant identification, leaf condition evaluation, and structured diagnostic insights.',
      impact: 'Combines ML-driven image/data analysis with a reliable Java application architecture.',
      tech: ['Java', 'Python', 'Machine Learning', 'REST APIs', 'MySQL'],
      liveUrl: '',
      githubUrl: 'https://github.com/Dhanunjay8055',
      featured: true,
    },
    {
      id: 'deepxen',
      title: 'DeepXen',
      subtitle: 'Wadhwani Entrepreneurship',
      category: 'Venture Prototype',
      description:
        'Tech venture prototype developed for the Wadhwani Entrepreneurship program, translating a real-world problem statement into a structured product architecture, user journey, and MVP blueprint.',
      impact: 'Developed and pitched as an end-to-end technology venture prototype.',
      tech: ['React', 'Java', 'Product Design', 'System Architecture'],
      liveUrl: '',
      githubUrl: 'https://github.com/Dhanunjay8055',
      featured: false,
    },
  ],
  educationTimeline: [
    {
      id: 'btech',
      period: 'Pursuing (JNTUK R24)',
      title: 'B.Tech in Computer Science & Engineering',
      institution: 'Andhra Loyola Institute of Engineering and Technology (ALIET), Vijayawada',
      type: 'Education',
      description:
        'Focusing on Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, and full-stack software engineering with Java & Python.',
    },
    {
      id: 'diploma',
      period: 'Completed 2026',
      title: 'Diploma in Computer Science & Engineering',
      institution: 'Computer Science & Engineering',
      type: 'Education',
      description:
        'Built a strong foundation in programming fundamentals, core software development, relational databases, and web technologies.',
    },
    {
      id: 'community',
      period: 'Ongoing',
      title: 'Java Programming Educator (Telugu)',
      institution: 'YouTube & Developer Community',
      type: 'Community / Content',
      description:
        'Creator of beginner-friendly Java programming tutorials in Telugu, simplifying core OOP concepts, problem-solving, and backend fundamentals for aspiring developers.',
    },
  ],
};
