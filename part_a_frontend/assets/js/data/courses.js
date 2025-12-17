
const coursesData = [
    // ΥΠΑΡΧΟΝΤΑ ΜΑΘΗΜΑΤΑ
    {
        id: 'c1',
        title: 'Python: Βασικές Αρχές',
        category: 'προγραμματισμός',
        level: 'αρχάριο',
        duration: '10h',
        description: 'Εισαγωγή στη σύνταξη και τις βασικές δομές της Python.',
        available: true,
        difficulty: 1,
        image: 'python.jpg'
    },
    {
        id: 'c2',
        title: 'Εισαγωγή στα Δίκτυα (TCP/IP)',
        category: 'δίκτυα',
        level: 'μεσαίο',
        duration: '15h',
        description: 'Βασικές έννοιες πρωτοκόλλων δικτύου και μοντέλο OSI.',
        available: true,
        difficulty: 2,
        image: 'networks.jpg'
    },
    {
        id: 'c3',
        title: 'Web Security: XSS & CSRF',
        category: 'ασφάλεια',
        level: 'προχωρημένο',
        duration: '20h',
        description: 'Προστασία από κοινές ευπάθειες σε web εφαρμογές.',
        available: false,
        difficulty: 3,
        image: 'security.jpg'
    },
    {
        id: 'c4',
        title: 'SQL για Data Science',
        category: 'βάσεις δεδομένων',
        level: 'μεσαίο',
        duration: '12h',
        description: 'Σύνθετα ερωτήματα και βελτιστοποίηση βάσεων.',
        available: true,
        difficulty: 2,
        image: 'sql.jpg'
    },

    // ΝΕΑ ΜΑΘΗΜΑΤΑ ΠΛΗΡΟΦΟΡΙΚΗΣ
    {
        id: 'c5',
        title: 'React.js & State Management',
        category: 'προγραμματισμός',
        level: 'προχωρημένο',
        duration: '35h',
        description: 'Ανάπτυξη σύγχρονων Single Page Applications (SPAs) με React και Redux.',
        available: true,
        difficulty: 3,
        image: 'react.jpg'
    },
    {
        id: 'c6',
        title: 'Σχεδιασμός Βάσεων Δεδομένων NoSQL',
        category: 'βάσεις δεδομένων',
        level: 'μεσαίο',
        duration: '18h',
        description: 'Εισαγωγή σε MongoDB και Cassandra, μοντελοποίηση δεδομένων.',
        available: true,
        difficulty: 2,
        image: 'mongodb.jpg'
    },
    {
        id: 'c7',
        title: 'Cloud Computing Fundamentals (AWS/Azure)',
        category: 'δίκτυα', // Το τοποθετούμε στα Δίκτυα/Υποδομές
        level: 'αρχάριο',
        duration: '10h',
        description: 'Βασικές έννοιες Cloud, IaaS, PaaS, Serverless.',
        available: true,
        difficulty: 1,
        image: 'cloud.jpg'
    },
    {
        id: 'c8',
        title: 'Ethical Hacking & Penetration Testing',
        category: 'ασφάλεια',
        level: 'προχωρημένο',
        duration: '40h',
        description: 'Μέθοδοι δοκιμών διείσδυσης και εργαλεία ασφαλείας.',
        available: true,
        difficulty: 3,
        image: 'hacking.jpg'
    }
];

const categories = [
    { id: 'cat1', name: 'Προγραμματισμός', icon: '💻' },
    { id: 'cat2', name: 'Δίκτυα', icon: '🌐' },
    { id: 'cat3', name: 'Ασφάλεια', icon: '🔒' },
    { id: 'cat4', name: 'Βάσεις Δεδομένων', icon: '💾' }
];