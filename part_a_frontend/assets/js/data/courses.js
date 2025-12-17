
const coursesData = [
    {
        id: 'c1',
        title: 'Python: Fundamentals',
        category: 'programming',
        level: 'beginner',
        duration: '10h',
        description: 'Introduction to Python syntax and basic structures.',
        available: true,
        difficulty: 1,
        rating: 4.5,
        image: 'python.jpg'
    },
    {
        id: 'c2',
        title: 'Introduction to Networking (TCP/IP)',
        category: 'networks',
        level: 'intermediate',
        duration: '15h',
        description: 'Basic concepts of network protocols and the OSI model.',
        available: true,
        difficulty: 2,
        rating: 4.0,
        image: 'networks.jpg'
    },
    {
        id: 'c3',
        title: 'Web Security: XSS & CSRF',
        category: 'security',
        level: 'advanced',
        duration: '20h',
        description: 'Protection against common vulnerabilities in web applications.',
        available: false,
        difficulty: 3,
        rating: 4.8,
        image: 'security.jpg'
    },
    {
        id: 'c4',
        title: 'SQL for Data Science',
        category: 'databases',
        level: 'intermediate',
        duration: '12h',
        description: 'Advanced queries and database optimization.',
        available: true,
        difficulty: 2,
        rating: 4.3,
        image: 'sql.jpg'
    },
    {
        id: 'c5',
        title: 'React.js & State Management',
        category: 'programming',
        level: 'advanced',
        duration: '35h',
        description: 'Developing modern Single Page Applications (SPAs) with React and Redux.',
        available: true,
        difficulty: 3,
        rating: 4.7,
        image: 'react.jpg'
    },
    {
        id: 'c6',
        title: 'NoSQL Database Design',
        category: 'databases',
        level: 'intermediate',
        duration: '18h',
        description: 'Introduction to MongoDB and Cassandra, data modeling.',
        available: true,
        difficulty: 2,
        rating: 4.2,
        image: 'mongodb.jpg'
    },
    {
        id: 'c7',
        title: 'Cloud Computing Fundamentals (AWS/Azure)',
        category: 'networks', 
        level: 'beginner',
        duration: '10h',
        description: 'Core cloud concepts: IaaS, PaaS, Serverless.',
        available: true,
        difficulty: 1,
        rating: 4.4,    
        image: 'cloud.jpg'
    },
    {
        id: 'c8',
        title: 'Ethical Hacking & Penetration Testing',
        category: 'security',
        level: 'advanced',
        duration: '40h',
        description: 'Penetration testing methods and security tools.',
        available: true,
        difficulty: 3,
        rating: 4.9,
        image: 'hacking.jpg'
    }
];

const categories = [
    { id: 'cat1', name: 'Programming', icon: '💻' },
    { id: 'cat2', name: 'Networks', icon: '🌐' },
    { id: 'cat3', name: 'Security', icon: '🔒' },
    { id: 'cat4', name: 'Databases', icon: '💾' }
];
