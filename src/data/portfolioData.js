export const personal = {
  name: 'Shubham Sharma',
  role: 'Full Stack Developer',
  tagline: 'React.js · Node.js · MongoDB · PostgreSQL',
  location: 'Chandigarh, India',
  phone: '+91 98152 51123',
  email: 'shubhamsharma01009@gmail.com',
  linkedin: 'https://linkedin.com/in/shubhamsharma',
  // Replace with your actual image path once added: '/images/profile.jpg'
  profileImage: null,
  about:
    'I am a passionate Full Stack Developer completed my MCA at Chandigarh University. I build scalable web applications for international clients, with hands-on experience in real-time systems, payment gateway integrations, and RESTful APIs. I thrive in agile cross-functional teams and am focused on clean, production-ready code.',
};

export const skills = [
  {
    category: 'Frontend',
    items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Django'],
  },
  {
    category: 'Databases',
    items: ['MongoDB', 'PostgreSQL'],
  },
  {
    category: 'Real-time & Payments',
    items: ['Socket.IO', 'WebSockets', 'Stripe', 'Razorpay', 'RazorpayX', 'Tremendous'],
  },
  {
    category: 'Tools & Others',
    items: ['Git', 'Agile/Scrum', 'Cron Jobs', 'Redux Toolkit'],
  },
];

export const experiences = [
  {
    id: 1,
    title: 'Junior Full Stack Developer',
    company: 'iArt Technologies Pvt. Ltd.',
    location: 'Mohali, India',
    period: 'Jan 2025 – Present',
    current: true,
    points: [
      'Build and maintain scalable web applications using React.js, Node.js, Django, MongoDB, and PostgreSQL for international clients.',
      'Design and develop secure RESTful APIs, role-based access control systems, and real-time features using Socket.IO/WebSockets.',
      'Integrate payment gateways (Stripe, Razorpay, RazorpayX, Tremendous) for payment processing, wallet management, and global payouts.',
      'Collaborate in agile cross-functional teams with a focus on performance optimization, clean code, and production-ready delivery.',
    ],
  },
  {
    id: 2,
    title: 'Full Stack Developer Intern (MERN)',
    company: 'Devex Hub Pvt. Ltd.',
    location: 'Mohali, India',
    period: 'Jun 2023 – Dec 2023',
    current: false,
    points: [
      'Completed 6-month industrial training in MERN stack development, building REST APIs in Node.js, implementing Redux state management, and working on API integrations and client-side routing.',
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: 'Food Order Management System',
    tech: ['React.js', 'Node.js', 'MongoDB', 'PostgreSQL', 'Socket.IO', 'Stripe', 'POS'],
    image: 'https://images.pexels.com/photos/6424584/pexels-photo-6424584.jpeg?auto=compress&cs=tinysrgb&w=800',
    points: [
      'Engineered a scalable restaurant management platform for a US client with 5 hierarchical user roles and granular permission management.',
      'Built real-time order tracking and live updates via Socket.IO/WebSockets; integrated POS systems for automatic order/menu/transaction sync.',
      'Implemented advanced Stripe payment workflows including payment hold, capture, and cancellation for reliable transaction management.',
    ],
  },
  {
    id: 2,
    title: 'Hint Game Platform',
    tech: ['React.js', 'Node.js', 'Socket.IO', 'Razorpay', 'RazorpayX', 'Tremendous', 'Cron Jobs'],
    image: 'https://images.pexels.com/photos/5125366/pexels-photo-5125366.jpeg?auto=compress&cs=tinysrgb&w=800',
    points: [
      'Developed a real-time puzzle and reward gaming platform serving users across Asia and America with automated game scheduling via cron jobs.',
      'Built live leaderboards, real-time gameplay updates, and a wallet/reward system using Socket.IO; winners receive prize money instantly.',
      'Integrated Razorpay, RazorpayX and Tremendous payout systems for secure domestic and international reward withdrawals.',
    ],
  },
];

export const education = [
  {
    id: 1,
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Chandigarh University, Punjab',
    period: '2024 – 2026',
    score: 'CGPA: 8.75',
    current: true,
  },
  {
    id: 2,
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Govt. College of Commerce & Business Administration, Chandigarh (Panjab University)',
    period: '2020 – 2023',
    score: '76.4%',
    current: false,
  },
];

export const certifications = [
  { id: 1, title: 'ReactJS', issuer: 'Scaler' },
  { id: 2, title: 'NSS Grade-B', issuer: 'National Service Scheme' },
  { id: 3, title: 'VADA Certificate of Appreciation', issuer: 'Victory Against Drug Abuse' },
];

export const languages = ['English', 'Hindi', 'Punjabi'];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];
