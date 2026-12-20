
interface Question {
    createdAt: string;
    id: string;
    doubt: string;
    answer?: string;
    user: { name: string };
    userId: string;
}

const hardcodedFAQs: Question[] = [
    {
        id: '3',
        createdAt: new Date().toISOString(),
        doubt: 'Best time to visit Ayodhya',
        answer: `
<p>The best time to visit Ayodhya is from <strong>mid-October to mid-April</strong>, with mild days and refreshing nights. The weather during this period is ideal for sightseeing and experiencing the city’s rich religious landmarks. Visitors can also enjoy the vibrant festive atmosphere of major religious celebrations. Average temperatures range from <strong>10-25°C</strong>, and budget-friendly lodging options are available.</p>
`,
        user: { name: 'Admin' },
        userId: '1'
    },
    {
        id: '4',
        createdAt: new Date().toISOString(),
        doubt: 'Top 5 places to visit in Ayodhya',
        answer: `
<ul>
<li>Shri Ram Janam Bhumi Nyas</li>
<li>Shri Hanuman Garhi Mandir</li>
<li>Kanak Bhawan</li>
<li>Guptar Ghat</li>
<li>Ram Ki Paidi</li>
</ul>
`,
        user: { name: 'Admin' },
        userId: '1'
    },
    {
        id: '5',
        createdAt: new Date().toISOString(),
        doubt: 'Top 5 hotels in Ayodhya',
        answer: `
<ul>
<li>Hotel Panchsheel, Ayodhya</li>
<li>Hotel Shane Avadh</li>
<li>Kohinoor Palace - A Heritage Hotel</li>
<li>Hotel Krinoscco</li>
<li>Hotel Krishna Palace</li>
</ul>
`,
        user: { name: 'Admin' },
        userId: '1'
    },
    {
        id: '6',
        createdAt: new Date().toISOString(),
        doubt: 'Top 5 restaurants in Ayodhya',
        answer: `
<ul>
<li>Dalmia's Saffron Vatika Restaurants</li>
<li>Udupi 2 Mumbai</li>
<li>Tipsy Town</li>
<li>The Aura Restaurant</li>
<li>M3 Cafe and Restaurants</li>
</ul>
`,
        user: { name: 'Admin' },
        userId: '1'
    },
    {
        id: '7',
        createdAt: new Date().toISOString(),
        doubt: 'What languages are commonly spoken in Ayodhya, and are guides available in English?',
        answer: `
<p>In Ayodhya, <strong>Hindi</strong> and <strong>Awadhi</strong> are the most widely spoken regional languages, while <strong>English</strong> is also commonly understood, especially in tourist areas. Ayodhya is known for its deep religious and historical roots, drawing in pilgrims and history enthusiasts alike. Visitors can also enjoy shopping for spiritual souvenirs and handcrafted goods, which reflect the unique culture and heritage of Ayodhya.</p>
`,
        user: { name: 'Admin' },
        userId: '1'
    }
];

export {
    hardcodedFAQs
}