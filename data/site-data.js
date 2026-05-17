/**
 * site-data.js
 * Centralized editable content for the portfolio.
 * Update this file to change copy, stats, skills, timeline, gallery, and contact info.
 */

export const SITE_CONFIG = {
  name: 'Navjot',
  title: 'Developer · Inventor · AI-Hardware Creator',
  tagline: 'Building the future at the intersection of AI, robotics, and embedded systems.',
  email: 'navjott2005@gmail.com',
  copyrightYear: new Date().getFullYear(),
  loaderDuration: 2200,
};

export const HERO_DATA = {
  roles: [
    'AI Developer',
    'Hardware Innovator',
    'Robotics Builder',
    'Embedded Systems Creator',
  ],
  cta: {
    work: { label: 'View My Work', href: '#projects' },
    contact: { label: 'Contact Me', href: '#contact' },
  },
  social: [
    { name: 'GitHub', icon: 'github', href: 'https://github.com/navjot1314', label: 'GitHub' },
    { name: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/m-navjot-01545a2b3', label: 'LinkedIn' },
    { name: 'Email', icon: 'mail', href: 'mailto:navjott2005@gmail.com', label: 'Email' },
  ],
  profileImage: 'assets/images/profile.png',
};

export const ABOUT_DATA = {
  heading: 'About Me',
  intro:
    'I design and build intelligent systems that bridge software, hardware, and human experience. From wearable safety tech to AI-powered surfaces and companion robots, I prototype fast, iterate boldly, and ship ideas that feel like science fiction made real.',
  bio: 'Passionate about embedded systems, machine learning, and human-centered innovation. I love turning complex problems into elegant physical and digital products.',
  education: 'Computer Science & Engineering — focused on AI, robotics, and IoT.',
  goals: 'Scale impactful prototypes into production-ready products that improve lives.',
  experience:
    'Hands-on builder across ESP32, Raspberry Pi, CNN pipelines, and full-stack interfaces.',
  stats: [
    { id: 'projects', label: 'Projects Built', value: 24, suffix: '+' },
    { id: 'tech', label: 'Technologies Learned', value: 40, suffix: '+' },
    { id: 'prototypes', label: 'Prototypes Created', value: 15, suffix: '+' },
  ],
  journey: [
    { year: '2020', title: 'First Microcontroller', desc: 'Started with Arduino and embedded fundamentals.' },
    { year: '2021', title: 'AI & Vision', desc: 'Explored computer vision and neural networks.' },
    { year: '2022', title: 'Robotics', desc: 'Built autonomous and companion robot prototypes.' },
    { year: '2024', title: 'Wearables & IoT', desc: 'Shipped safety and smart-surface hardware projects.' },
  ],
};

export const SKILLS_DATA = {
  heading: 'Skills & Expertise',
  categories: [
    {
      id: 'frontend',
      title: 'Frontend',
      icon: '◈',
      skills: [
        { name: 'HTML / CSS / JS', level: 92 },
        { name: 'UI Animation', level: 88 },
        { name: 'Responsive Design', level: 90 },
      ],
    },
    {
      id: 'backend',
      title: 'Backend',
      icon: '◇',
      skills: [
        { name: 'Node.js / APIs', level: 78 },
        { name: 'Python', level: 85 },
        { name: 'Databases', level: 72 },
      ],
    },
    {
      id: 'embedded',
      title: 'Embedded Systems',
      icon: '⬡',
      skills: [
        { name: 'ESP32 / Arduino', level: 90 },
        { name: 'C / C++', level: 82 },
        { name: 'RTOS & Firmware', level: 75 },
      ],
    },
    {
      id: 'ai',
      title: 'AI / ML',
      icon: '◎',
      skills: [
        { name: 'TensorFlow / PyTorch', level: 80 },
        { name: 'Computer Vision', level: 85 },
        { name: 'CNN / Deep Learning', level: 82 },
      ],
    },
    {
      id: 'hardware',
      title: 'Hardware',
      icon: '▣',
      skills: [
        { name: 'PCB & Prototyping', level: 76 },
        { name: 'Sensors & Actuators', level: 88 },
        { name: 'Raspberry Pi', level: 90 },
      ],
    },
  ],
};

export const TIMELINE_DATA = {
  heading: 'Experience & Journey',
  items: [
    {
      date: '2024',
      title: 'Safety Bracelet Prototype',
      category: 'milestone',
      desc: 'Designed subscription-free wearable SOS with GPS and LoRa.',
    },
    {
      date: '2023',
      title: 'Holo Mat Development',
      category: 'project',
      desc: 'Built AI-powered interactive projection surface with Raspberry Pi.',
    },
    {
      date: '2023',
      title: 'Brain Tumor AI Model',
      category: 'achievement',
      desc: 'Trained CNN for MRI-based tumor detection with strong validation metrics.',
    },
    {
      date: '2022',
      title: 'WALL-E Companion Robot',
      category: 'milestone',
      desc: 'Offline voice recognition and emotional personality simulation.',
    },
    {
      date: '2021',
      title: 'Deep Learning Foundations',
      category: 'learning',
      desc: 'Mastered CNN architectures, datasets, and medical imaging pipelines.',
    },
    {
      date: '2020',
      title: 'Embedded Systems Start',
      category: 'learning',
      desc: 'Began hardware hacking with microcontrollers and sensor fusion.',
    },
  ],
};

export const GALLERY_DATA = {
  heading: 'Gallery & Showcase',
  filters: ['all', 'hardware', 'ai', 'robotics', 'wearables'],
  items: [
    { id: 'g1', title: 'Safety Bracelet', category: 'wearables', image: 'assets/images/gallery-1.svg', type: 'image' },
    { id: 'g2', title: 'Holo Mat Surface', category: 'hardware', image: 'assets/images/gallery-2.svg', type: 'image' },
    { id: 'g3', title: 'MRI AI Pipeline', category: 'ai', image: 'assets/images/gallery-3.svg', type: 'image' },
    { id: 'g4', title: 'Companion Robot', category: 'robotics', image: 'assets/images/gallery-4.svg', type: 'image' },
    { id: 'g5', title: 'ESP32 Prototype', category: 'hardware', image: 'assets/images/gallery-5.svg', type: 'image' },
    { id: 'g6', title: 'Sensor Array', category: 'hardware', image: 'assets/images/gallery-6.svg', type: 'image' },
  ],
};

export const CONTACT_DATA = {
  heading: 'Get In Touch',
  subtext: 'Have a project, collaboration, or idea? Let’s build something extraordinary.',
  social: HERO_DATA.social,
  form: {
    namePlaceholder: 'Your Name',
    emailPlaceholder: 'your@email.com',
    messagePlaceholder: 'Tell me about your project...',
    submitLabel: 'Send Message',
  },
};

export const NAV_LINKS = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#timeline', label: 'Journey' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];
