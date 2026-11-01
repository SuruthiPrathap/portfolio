export const profile = {
  name: 'Suruthi Prathap',
  firstName: 'Suruthi',
  initials: 'SP',
  role: 'MERN Stack Developer',
  location: 'India',
  phone: '+91 8148333181',        // [replace] how it looks on the page
  phoneLink: '+91 8148333181',      // [replace] same number, no spaces
  email: 'suruthiprathap814@gmail.com',
  github: 'https://github.com/SuruthiPrathap',
  linkedin: 'https://www.linkedin.com/in/suruthi-prathap-3885742a2',
  resume: '/resume.pdf',
}

// Skills grouped. Remove anything you cannot explain in an interview.
export const skillGroups = [
  {
    group: 'Frontend',
    items: [
      { name: 'React', note: 'Components, props, hooks and state management' },
      { name: 'JavaScript', note: 'ES6+, async/await and DOM handling' },
      { name: 'HTML & CSS', note: 'Responsive layouts with Flexbox and Grid' },
    ],
  },
  {
    group: 'Backend',
    items: [
      { name: 'Node.js', note: 'Server-side JavaScript' },
      { name: 'Express.js', note: 'Routes and APIs connected to a React frontend' },
    ],
  },
  {
    group: 'Database',
    items: [
      { name: 'MongoDB', note: 'Storing and managing application data' },
    ],
  },
  {
    group: 'Tools and Workflow',
    items: [
      { name: 'Git & GitHub', note: 'Version control, used in a team at Hazzino' },
    ],
  },
]

// Set image to e.g. '/projects/private-hub.png' (file in public/projects)
// Set live to a URL only if the project is really deployed. Empty = button hidden.
export const projects = [
 {
  number: '01',
  title: 'ShopMate',
  type: 'Multi-vendor e-commerce marketplace · MERN',
  problem:
    'A marketplace where customers shop, sellers apply to sell, and an admin approves sellers and manages orders.',
  features: [
    'Customer sign up and login with JWT and bcrypt, cart, wishlist and order history',
    'Smart search that understands queries like "shoes under 3k"',
    'Checkout with Cash on Delivery or UPI ID, and WhatsApp order confirmation',
    'Seller onboarding with admin approval, and a seller dashboard with image upload',
    'Role-based access for customers, sellers and admin',
    'Prices recalculated on the server, so they cannot be changed from the browser',
  ],
  tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JWT', 'Cloudinary'],
  contribution:
    'Designed and built the full stack myself: the React interface, the REST API, the MongoDB models and the seller approval flow.',
  image: '/projects/shopmate.png',
  live: 'https://shopmate-rc15.vercel.app/',
  github: 'https://github.com/SuruthiPrathap/shopmate',
  note: 'Hosted on a free plan, so the first load may take about 30 seconds.',
},

 {
  number: '02',
  title: 'DineNow',
  type: 'Restaurant and cafe web app · React + Firebase',
  problem:
    'A restaurant and cafe website where customers browse the menu, place orders, book tables and track their orders, while the owner manages everything from an admin dashboard.',
  features: [
    'Menu by category with cart, wishlist and ratings',
    'Order tracking with live updates, and cancel within 5 minutes',
    'Admin login and dashboard to manage orders and bookings',
    'Order through WhatsApp or a UPI link',
    'Menu assistant chatbot with typo-tolerant search (rule-based)',
  ],
  tech: ['React', 'Vite', 'React Router', 'Context API', 'Firebase', 'CSS'],
  contribution:
    'Built the whole app myself: the React pages and routes, cart and wishlist state, Firebase Firestore and Authentication, security rules, and the Vercel deployment.',
  image: '/projects/dinenow.png',
  live: 'https://dinenow-ten.vercel.app/',
  github: 'https://github.com/SuruthiPrathap/dinenow',
},
 {
  number: '03',
  title: 'Private Hub',
  type: 'Full-stack MERN application · Internship project',
  problem:
    'A web portal for managing URLs securely. Users sign in, and only authorized users can access the URLs shared with them.',
  features: [
    'Secure user authentication with password hashing and token-based login',
    'Role-based access, with separate admin and user permissions',
    'Dynamic data management for URLs',
    'Responsive React interface with protected routes and state management',
  ],
  tech: ['MongoDB', 'Express.js', 'React', 'Node.js'],
  contribution:
    'Built during my MERN Stack internship at Tarcin Robotics. [Write 1 or 2 sentences about the parts you personally built.]',
  image: '',       // later: '/projects/private-hub.png'
  demoVideo: '',   // later: 'https://youtu.be/YOUR-VIDEO-ID'
  note: 'Private company project. The code is not public, but I can explain the architecture in an interview.',
},
]

// Most recent first
export const experience = [
  {
    period: 'Feb 2026 – Jul 2026',
    role: 'MERN Stack Intern',
    company: 'Tarcin Robotics, Madurai',
    points: [
      'Built two projects: a frontend project in React and a full-stack MERN project.',
      'Built responsive user interfaces with React and connected them to APIs made with Node.js and Express.js.',
      'Learned Node.js, Express.js and MongoDB through real project work.',
      '[Add one real achievement, if any]',
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    period: 'Jun 2025 – Jul 2025',
    role: 'Frontend Development Intern',
    company: 'Hazzino Technologies, Theni',
    points: [
      'Designed and built responsive web pages with HTML, CSS and JavaScript.',
      'Added interactivity to websites and worked on real tasks.',
      'Used Git for version control in a team.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Git'],
  },
]

// Suggestions only. Delete any line you are not really learning.
export const learning = [
  { title: 'JavaScript problem-solving', note: 'Practising data structures and logic.' },
  { title: 'REST API development', note: 'Cleaner routes and response design.' },
  { title: 'Validation and error handling', note: 'Making backends safer and clearer.' },
  { title: 'Git and GitHub workflow', note: 'Branches, pull requests and reviews.' },
  { title: 'Testing and deployment', note: 'Shipping and checking my projects.' },
]