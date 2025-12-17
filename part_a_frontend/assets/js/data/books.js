
const booksData = [
    {
        id: 'b1',
        title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
        author: 'Robert C. Martin',
        category: 'προγραμματισμός',
        type: 'βιβλίο',
        description: 'Βασικές αρχές για τη συγγραφή ποιοτικού, ευανάγνωστου κώδικα.',
        rating: 4.8,
        image: 'clean-code.jpg'
    },
    {
        id: 'b2',
        title: 'Computer Networking: A Top-Down Approach',
        author: 'James Kurose',
        category: 'δίκτυα',
        type: 'βιβλίο',
        description: 'Κλασικό εγχειρίδιο για την αρχιτεκτονική και τα πρωτόκολλα των δικτύων.',
        rating: 4.5,
        image: 'kurose.jpg'
    },
    {
        id: 'v1',
        title: 'Full Stack Web Dev Roadmap 2025',
        author: 'Traversy Media',
        category: 'προγραμματισμός',
        type: 'βίντεο',
        description: 'Οδικός χάρτης για την εκμάθηση των τεχνολογιών Full Stack.',
        rating: 4.9,
        image: 'roadmap.jpg'
    },
    {
        id: 'v2',
        title: 'SQL Crash Course for Beginners',
        author: 'FreeCodeCamp',
        category: 'βάσεις δεδομένων',
        type: 'βίντεο',
        description: 'Ολοκληρωτικό σεμινάριο για τις βάσεις δεδομένων και τη γλώσσα SQL.',
        rating: 4.7,
        image: 'sql-video.jpg'
    },
];

// Συνδυάζουμε τα δεδομένα για να μπορούμε να τα χρησιμοποιήσουμε εύκολα σε μια σελίδα λεπτομερειών
const allContent = [...coursesData, ...booksData];