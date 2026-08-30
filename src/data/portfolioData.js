import photo from '../data/photo.png';
import resume from '../data/Shubham_Sharma_CV.pdf';

export const personal = {
  name: 'Shubham Sharma',
  role: 'Full Stack Developer',
  tagline: 'React.js | Node.js | MongoDB | PostgreSQL',
  location: 'Chandigarh, India',
  phone: '+91 98152 51123',
  email: 'shubhamsharma01009@gmail.com',
  linkedin: 'https://linkedin.com/in/shubhamsharma',
  // Replace with your actual image path once added: '/images/profile.jpg'
  profileImage: photo,
  resume: resume,
  about:
    `I am a passionate Full Stack Developer with 1.5+ years of experience building scalable web applications using React.js, Node.js, Express.js, MongoDB, and PostgreSQL. Skilled in developing secure REST APIs, real-time features with Socket.IO/WebSockets, and payment gateway integrations (Stripe, Razorpay, RazorpayX, Tremendous). Experienced in Agile/Scrum environments, role-based access control systems, and delivering production-ready code for international clients.`,
  // about:
  //   'I am a passionate Full Stack Developer completed my MCA at Chandigarh University. I build scalable web applications for international clients, with hands-on experience in real-time systems, payment gateway integrations, and RESTful APIs. I thrive in agile cross-functional teams and am focused on clean, production-ready code.',
};

export const skills = [
  {
    category: 'Frontend',
    kicker: 'Interfaces + interaction',
    description:
      'Responsive, component-driven UIs built for real usage — clean state handling, accessible markup, and layouts that hold up across devices.',
    items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    category: 'Backend',
    kicker: 'Services + APIs',
    description:
      'Server-side logic and REST APIs that stay predictable under load, with clear route structure, validation, and error handling from day one.',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Django'],
  },
  {
    category: 'Databases',
    kicker: 'Data + persistence',
    description:
      'Schema design across relational and document stores, chosen per use case rather than habit — normalized where it matters, flexible where it helps.',
    items: ['MongoDB', 'PostgreSQL'],
  },
  {
    category: 'Real-time & Payments',
    kicker: 'Live state + money movement',
    description:
      'Socket-driven features that stay in sync under concurrent users, plus payment and payout integrations built around reconciliation and edge cases, not just the happy path.',
    items: ['Socket.IO', 'WebSockets', 'Stripe', 'Razorpay', 'RazorpayX', 'Tremendous'],
  },
  {
    category: 'Tools & Others',
    kicker: 'Workflow + delivery',
    description:
      'The day-to-day layer that keeps a codebase and a team moving — version control discipline, sprint cadence, scheduled jobs, and state management that scales with the app.',
    items: ['Git', 'Agile/Scrum', 'Cron Jobs', 'Redux Toolkit'],
  },
];

export const aboutDecor = {
  moon: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
  bottomLeft:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
  lego: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
  bottomRight:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
};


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

    tech: [
      'React.js',
      'Node.js',
      'MongoDB',
      'PostgreSQL',
      'Socket.IO',
      'Stripe',
      'POS',
    ],

    image:
      'https://images.pexels.com/photos/6424584/pexels-photo-6424584.jpeg?auto=compress&cs=tinysrgb&w=800',

    points: [
      'Engineered a scalable restaurant management platform for a US client with 5 hierarchical user roles and granular permission management.',
      'Built real-time order tracking and live updates via Socket.IO/WebSockets; integrated POS systems for automatic order/menu/transaction sync.',
      'Implemented advanced Stripe payment workflows including payment hold, capture, and cancellation for reliable transaction management.',
    ],
  },

  {
    id: 2,

    title: 'Hint Game Platform',

    tech: [
      'React.js',
      'Node.js',
      'Socket.IO',
      'Razorpay',
      'RazorpayX',
      'Tremendous',
      'Cron Jobs',
    ],

    image:
      'https://images.pexels.com/photos/5125366/pexels-photo-5125366.jpeg?auto=compress&cs=tinysrgb&w=800',

    points: [
      'Developed a real-time puzzle and reward gaming platform serving users across Asia and America with automated game scheduling via cron jobs.',
      'Built live leaderboards, real-time gameplay updates, and a wallet/reward system using Socket.IO; winners receive prize money instantly.',
      'Integrated Razorpay, RazorpayX and Tremendous payout systems for secure domestic and international reward withdrawals.',
    ],
  },

  {
    id: 3,

    title: 'Judicial Academy',

    tech: [
      'React.js',
      'Node.js',
      'Mobile App',
      'Role-Based Access',
      'YouTube Integration',
    ],

    image:
      'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=800',

    points: [
      'Developed a secure digital learning platform for legal education with dedicated Admin Web Portal and Student Mobile Application.',
      'Implemented course, chapter, e-book, PDF, video, quiz, and assessment management with granular student-level content access control.',
      'Built single-device authentication to prevent account sharing, with administrator-controlled device switching and access revocation.',
    ],
  },

  {
    id: 4,

    title: 'HRMS – Human Resource Management System',

    tech: [
      'React.js',
      'Node.js',
      'Role-Based Access',
      'Attendance',
      'Email Notifications',
    ],

    image:
      'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',

    points: [
      'Built a comprehensive HR management platform with dedicated access for Administrators, HR, and Employees.',
      'Implemented employee onboarding, attendance check-in/check-out, leave management, attendance regularization, LOP tracking, and company asset management.',
      'Developed automated email notifications and secure document management for personal and banking documents.',
    ],
  },

  {
    id: 5,

    title: 'Scaffolders CRM',

    tech: [
      'React.js',
      'Node.js',
      'Role-Based Access',
      'Mobile App',
      'PDF Generation',
    ],

    image:
      'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',

    points: [
      'Developed a lead and customer management platform with role-based access, lead assignment, customer management, and task tracking.',
      'Implemented complete lead-to-customer workflow with follow-ups, pending lead monitoring, notes, permissions, and quotation generation.',
      'Built a dedicated mobile application for field marketing teams to capture leads and update follow-ups from client locations.',
    ],
  },

  {
    id: 6,

    title: 'Property Management System',

    tech: [
      'React.js',
      'Node.js',
      'Role-Based Access',
      'Property Listings',
      'Advanced Search',
    ],

    image:
      'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800',

    points: [
      'Developed a real estate platform for property owners, agents, and administrators to manage and publish property listings.',
      'Implemented advanced property search, multi-filter functionality, property image management, user authentication, and inquiry management.',
      'Built an admin approval workflow for user and agent listings, ensuring only verified properties are published on the platform.',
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
    current: false,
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
  // { id: 2, title: 'NSS Grade-B', issuer: 'National Service Scheme' },
  // { id: 3, title: 'VADA Certificate of Appreciation', issuer: 'Victory Against Drug Abuse' },
];

export const languages = ['English', 'Hindi', 'Punjabi'];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];
