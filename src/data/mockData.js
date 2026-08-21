export const initialCourses = [
  {
    id: 'course-1',
    title: 'Full-Stack Web Development Bootcamp 2026',
    subtitle: 'Master React, Node.js, Next.js 15, TypeScript & Tailwind CSS from scratch to deployment.',
    category: 'Development',
    price: 4999,
    originalPrice: 8999,
    rating: 4.9,
    reviewsCount: 1240,
    studentsCount: 5430,
    instructor: 'Alex Rivera',
    instructorTitle: 'Senior Full Stack Architect',
    instructorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
    youtubeUrl: 'https://www.youtube.com/embed/SqcY0GlETPk',
    duration: '42 Hours',
    lessonsCount: 118,
    level: 'All Levels',
    status: 'Published',
    enrolled: true,
    progress: 68,
    lastAccessed: '2 hours ago',
    badge: 'Bestseller',
    description: 'Build modern, real-world full-stack web applications using the modern JavaScript ecosystem. Includes React 19, Server Components, Node, Express, PostgreSQL, Prisma, and automated cloud deployments.',
    features: [
      'Access to 42+ hours of HD video content',
      'Downloadable source code & starter boilerplate projects',
      'Lifetime access & completion certificate',
      'Dedicated Q&A support community'
    ],
    curriculum: [
      { section: '1. Modern JavaScript & ES2026 Fundamentals', lessons: ['Async/Await & Promises', 'Array Methods & Destructuring', 'ES Modules'] },
      { section: '2. React 19 Architecture', lessons: ['Component Lifecycle & State', 'Custom Hooks & Context API', 'Performance Optimization'] },
      { section: '3. Backend API Development', lessons: ['Express Server Setup', 'RESTful API Architecture', 'JWT Authentication & Security'] },
      { section: '4. Database & Deployment', lessons: ['Prisma ORM & PostgreSQL', 'Docker Containers', 'Vercel & Cloudflare Deployments'] }
    ]
  },
  {
    id: 'course-2',
    title: 'UI/UX Design Masterclass: Figma & Design Systems',
    subtitle: 'Learn research, prototyping, design tokens, and modern micro-interactions in Figma.',
    category: 'Design',
    price: 3499,
    originalPrice: 6999,
    rating: 4.8,
    reviewsCount: 890,
    studentsCount: 3820,
    instructor: 'Elena Rostova',
    instructorTitle: 'Principal Product Designer',
    instructorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&auto=format&fit=crop&q=80',
    youtubeUrl: 'https://www.youtube.com/embed/c9Wg6Cb_YlU',
    duration: '28 Hours',
    lessonsCount: 76,
    level: 'Intermediate',
    status: 'Published',
    enrolled: true,
    progress: 35,
    lastAccessed: 'Yesterday',
    badge: 'Popular',
    description: 'Transform raw product ideas into high-converting, visually breathtaking user interfaces. Master Figma Auto-Layout 5.0, variables, tokens, accessibility standards, and seamless developer handoff.',
    features: [
      'Exclusive Figma UI Kit & Design System template',
      'Interactive prototyping exercises',
      'Personalized design feedback on capstones',
      'Certificate of Completion'
    ],
    curriculum: [
      { section: '1. User Research & Wireframing', lessons: ['User Personas & Journey Maps', 'Information Architecture', 'Low-Fidelity Sketching'] },
      { section: '2. Design Systems in Figma', lessons: ['Color Palettes & Typography Scales', 'Component Variants & Auto-Layout', 'Design Tokens'] }
    ]
  },
  {
    id: 'course-3',
    title: 'Python for AI & Machine Learning Specialization',
    subtitle: 'From NumPy & Pandas to Neural Networks with PyTorch and OpenAI API integrations.',
    category: 'AI & Data',
    price: 5499,
    originalPrice: 9999,
    rating: 4.95,
    reviewsCount: 2150,
    studentsCount: 8900,
    instructor: 'Dr. Marcus Vance',
    instructorTitle: 'AI Research Scientist',
    instructorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80',
    youtubeUrl: 'https://www.youtube.com/embed/kqtD5dpn9C8',
    duration: '54 Hours',
    lessonsCount: 142,
    level: 'All Levels',
    status: 'Published',
    enrolled: false,
    progress: 0,
    lastAccessed: null,
    badge: 'Trending',
    description: 'Deep dive into practical Artificial Intelligence engineering. Build custom LLM agents, train supervised models, process natural language, and deploy scalable ML APIs using FastAPI.',
    features: [
      '50+ Google Colab interactive notebooks',
      'Real-world LLM Agent building capstone',
      'GPU Cloud credits for model training',
      'Industry recognized credential'
    ],
    curriculum: [
      { section: '1. Data Science Foundation', lessons: ['NumPy Vectorization', 'Pandas Wrangling', 'Data Visualization with Seaborn'] },
      { section: '2. Machine Learning Algorithms', lessons: ['Linear Regression & Classification', 'Decision Trees & Random Forests', 'Model Evaluation'] }
    ]
  },
  {
    id: 'course-4',
    title: 'DevOps & Cloud Native Architecture (AWS, K8s, CI/CD)',
    subtitle: 'Master Docker, Kubernetes, Terraform, GitHub Actions, and AWS Infrastructure as Code.',
    category: 'DevOps',
    price: 4499,
    originalPrice: 7999,
    rating: 4.75,
    reviewsCount: 640,
    studentsCount: 2100,
    instructor: 'David Kim',
    instructorTitle: 'DevOps Lead Engineer',
    instructorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&auto=format&fit=crop&q=80',
    youtubeUrl: 'https://www.youtube.com/embed/hQcFE0RD0cQ',
    duration: '36 Hours',
    lessonsCount: 95,
    level: 'Advanced',
    status: 'Published',
    enrolled: false,
    progress: 0,
    lastAccessed: null,
    badge: 'New',
    description: 'Streamline software delivery pipelines with industrial DevOps standards. Automate multi-cloud infrastructure with Terraform, monitor clusters with Prometheus & Grafana, and master zero-downtime deployments.',
    features: [
      'Production-grade CI/CD templates',
      'Terraform AWS Infrastructure blueprints',
      'Kubernetes hands-on lab sandbox',
      'Career coaching & interview prep'
    ],
    curriculum: [
      { section: '1. Containerization & Orchestration', lessons: ['Docker Multi-stage Builds', 'Kubernetes Pods & Services', 'Helm Charts'] }
    ]
  }
];

export const initialCoupons = [
  {
    id: 'cup-1',
    code: 'WELCOME50',
    discountType: 'percentage', // 'percentage' | 'fixed'
    discountValue: 50,
    minSpend: 2499,
    expiryDate: '2026-12-31',
    usageLimit: 500,
    usageCount: 184,
    status: 'Active',
    description: '50% off on your first course enrollment!'
  },
  {
    id: 'cup-2',
    code: 'FLASHSALE30',
    discountType: 'percentage',
    discountValue: 30,
    minSpend: 1999,
    expiryDate: '2026-09-15',
    usageLimit: 300,
    usageCount: 112,
    status: 'Active',
    description: 'Flash sale! Save 30% on any course item.'
  },
  {
    id: 'cup-3',
    code: 'SAVE1000FIXED',
    discountType: 'fixed',
    discountValue: 1000,
    minSpend: 3499,
    expiryDate: '2026-10-01',
    usageLimit: 200,
    usageCount: 45,
    status: 'Active',
    description: 'Flat ₹1,000 instant discount on orders over ₹3,499'
  },
  {
    id: 'cup-4',
    code: 'SUMMER2025',
    discountType: 'percentage',
    discountValue: 25,
    minSpend: 0,
    expiryDate: '2025-08-31',
    usageLimit: 1000,
    usageCount: 1000,
    status: 'Expired',
    description: 'Past summer special promotional discount.'
  }
];

export const initialUsers = [
  {
    id: 'usr-1',
    name: 'Alex Rivera',
    email: 'alex.rivera@example.com',
    role: 'user', // 'user' | 'admin'
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    joinedDate: '2026-01-14',
    enrolledCount: 2,
    status: 'Active',
    phone: '+91 98765 43210',
    bio: 'Passionate web developer learning full-stack cloud engineering.',
    referralCode: 'ALEX2026'
  },
  {
    id: 'usr-2',
    name: 'Sarah Connor',
    email: 'sarah.c@example.com',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    joinedDate: '2026-02-01',
    enrolledCount: 4,
    status: 'Active',
    phone: '+91 98123 45678',
    bio: 'UX designer & creative technologist.',
    referralCode: 'SARAH20'
  },
  {
    id: 'usr-3',
    name: 'Admin Gateway',
    email: 'admin@gateway.io',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    joinedDate: '2025-11-10',
    enrolledCount: 4,
    status: 'Active',
    phone: '+91 99000 11223',
    bio: 'Platform Manager & Content Coordinator.',
    referralCode: 'ADMINGATE'
  },
  {
    id: 'usr-4',
    name: 'Michael Scott',
    email: 'm.scott@dunder.com',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    joinedDate: '2026-03-19',
    enrolledCount: 1,
    status: 'Blocked',
    phone: '+91 97654 32109',
    bio: 'Regional Manager looking to learn Python.',
    referralCode: 'MICHAEL50'
  }
];

export const initialPayments = [
  {
    id: 'TXN-98401',
    user: 'Alex Rivera',
    userEmail: 'alex.rivera@example.com',
    courseTitle: 'Full-Stack Web Development Bootcamp 2026',
    amount: 2499.50,
    originalPrice: 4999.00,
    couponCode: 'WELCOME50',
    date: '2026-08-10 14:32',
    paymentMethod: 'UPI / NetBanking',
    status: 'Completed'
  },
  {
    id: 'TXN-98402',
    user: 'Alex Rivera',
    userEmail: 'alex.rivera@example.com',
    courseTitle: 'UI/UX Design Masterclass: Figma & Design Systems',
    amount: 3499.00,
    originalPrice: 3499.00,
    couponCode: 'None',
    date: '2026-08-14 09:15',
    paymentMethod: 'Credit Card (•••• 4242)',
    status: 'Completed'
  },
  {
    id: 'TXN-98403',
    user: 'Sarah Connor',
    userEmail: 'sarah.c@example.com',
    courseTitle: 'Python for AI & Machine Learning Specialization',
    amount: 3849.30,
    originalPrice: 5499.00,
    couponCode: 'FLASHSALE30',
    date: '2026-08-15 18:45',
    paymentMethod: 'Razorpay',
    status: 'Completed'
  },
  {
    id: 'TXN-98404',
    user: 'Michael Scott',
    userEmail: 'm.scott@dunder.com',
    courseTitle: 'DevOps & Cloud Native Architecture',
    amount: 4499.00,
    originalPrice: 4499.00,
    couponCode: 'None',
    date: '2026-08-16 11:20',
    paymentMethod: 'UPI (GPay)',
    status: 'Pending'
  }
];

export const initialReferralData = {
  referralCode: 'ALEX2026',
  referralLink: 'https://gateway.io/signup?ref=ALEX2026',
  totalEarned: 12500.00,
  pendingRewards: 2500.00,
  totalInvites: 8,
  successfulConversions: 6,
  milestones: [
    { title: 'Bronze Referrer (3 Friends)', reward: '₹1,500 Bonus', achieved: true },
    { title: 'Silver Referrer (5 Friends)', reward: '₹3,500 Bonus', achieved: true },
    { title: 'Gold Referrer (10 Friends)', reward: 'Free Pro Course', achieved: false },
    { title: 'VIP Ambassador (25 Friends)', reward: '₹25,000 Cash Reward', achieved: false }
  ],
  invitesList: [
    { name: 'Jessica Alba', date: '2026-08-12', status: 'Purchased Course', reward: '₹1,000 Earned' },
    { name: 'David Beckham', date: '2026-08-10', status: 'Purchased Course', reward: '₹1,000 Earned' },
    { name: 'Bruce Wayne', date: '2026-08-05', status: 'Signed Up (Pending)', reward: '₹0 (Pending)' },
    { name: 'Clark Kent', date: '2026-08-01', status: 'Purchased Course', reward: '₹1,000 Earned' }
  ]
};
