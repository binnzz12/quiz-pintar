const SUBJECTS = [
    { 
        id: 'math', 
        name: 'Matematika', 
        description: 'Berhitung, Aljabar & Logika', 
        icon: 'icon-calculator', 
        color: 'bg-indigo-500', 
        lightColor: 'bg-indigo-100',
        textColor: 'text-indigo-600'
    },
    { 
        id: 'science', 
        name: 'Sains & Fisika', 
        description: 'Alam, Biologi & Fisika', 
        icon: 'icon-flask-conical', 
        color: 'bg-emerald-500', 
        lightColor: 'bg-emerald-100',
        textColor: 'text-emerald-600'
    },
    { 
        id: 'history', 
        name: 'Sejarah & Umum', 
        description: 'Pahlawan, Negara & Dunia', 
        icon: 'icon-landmark', 
        color: 'bg-amber-500', 
        lightColor: 'bg-amber-100',
        textColor: 'text-amber-600'
    },
    { 
        id: 'english', 
        name: 'Bahasa Inggris', 
        description: 'Vocabulary & Grammar', 
        icon: 'icon-languages', 
        color: 'bg-rose-500', 
        lightColor: 'bg-rose-100',
        textColor: 'text-rose-600'
    }
];

// Helper to shuffle array (Fisher-Yates)
const shuffleArray = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
};

// Expanded Database with SD, SMP, SMA/SMK levels mixed
const RAW_QUESTIONS = {
    'math': [
        // SD Level
        { question: "5 x 6 = ...", options: ["30", "25", "35", "40"], correctAnswer: 0 },
        { question: "100 - 25 = ...", options: ["65", "70", "75", "80"], correctAnswer: 2 },
        { question: "Bangun datar dengan 3 sudut disebut...", options: ["Persegi", "Lingkaran", "Segitiga", "Trapesium"], correctAnswer: 2 },
        { question: "Sudut siku-siku besarnya...", options: ["45°", "90°", "180°", "360°"], correctAnswer: 1 },
        { question: "KPK dari 3 dan 4 adalah...", options: ["7", "12", "15", "24"], correctAnswer: 1 },
        // SMP Level
        { question: "Rumus luas lingkaran adalah...", options: ["π x r", "π x r²", "2 x π x r", "π x d"], correctAnswer: 1 },
        { question: "(-5) x (-6) = ...", options: ["-30", "30", "11", "-11"], correctAnswer: 1 },
        { question: "Akar kuadrat dari 144 adalah...", options: ["10", "11", "12", "14"], correctAnswer: 2 },
        { question: "Jika 2x = 10, maka x = ...", options: ["2", "5", "8", "20"], correctAnswer: 1 },
        { question: "Peluang muncul angka dadu ganjil adalah...", options: ["1/2", "1/3", "1/4", "1/6"], correctAnswer: 0 },
        // SMK/SMA Level
        { question: "Nilai dari sin 90° adalah...", options: ["0", "1/2", "1", "∞"], correctAnswer: 2 },
        { question: "Logaritma basis 10 dari 100 adalah...", options: ["1", "2", "10", "100"], correctAnswer: 1 },
        { question: "Turunan dari 2x² adalah...", options: ["2x", "4x", "x²", "4"], correctAnswer: 1 },
        { question: "Matriks identitas ordo 2x2 memiliki elemen diagonal...", options: ["0 dan 0", "1 dan 1", "1 dan 0", "0 dan 1"], correctAnswer: 1 },
        { question: "Integral dari 2x dx adalah...", options: ["x² + C", "2x² + C", "x + C", "2 + C"], correctAnswer: 0 },
        // Campuran Tambahan
        { question: "75% dalam bentuk pecahan adalah...", options: ["1/2", "3/4", "2/3", "4/5"], correctAnswer: 1 },
        { question: "Volume kubus dengan sisi 5 cm adalah...", options: ["25 cm³", "100 cm³", "125 cm³", "150 cm³"], correctAnswer: 2 },
        { question: "Bilangan prima terkecil adalah...", options: ["1", "2", "3", "0"], correctAnswer: 1 },
        { question: "3 pangkat 3 adalah...", options: ["9", "18", "27", "81"], correctAnswer: 2 },
        { question: "Rumus Phytagoras adalah...", options: ["a² + b² = c²", "a + b = c", "a x b = c", "a - b = c"], correctAnswer: 0 }
    ],
    'science': [
        // SD Level
        { question: "Hewan pemakan tumbuhan disebut...", options: ["Karnivora", "Herbivora", "Omnivora", "Insektivora"], correctAnswer: 1 },
        { question: "Planet terdekat dengan matahari adalah...", options: ["Venus", "Bumi", "Merkurius", "Mars"], correctAnswer: 2 },
        { question: "Benda cair jika dipanaskan akan...", options: ["Membeku", "Menguap", "Menyublim", "Mengkristal"], correctAnswer: 1 },
        { question: "Bagian tumbuhan tempat fotosintesis adalah...", options: ["Akar", "Batang", "Daun", "Bunga"], correctAnswer: 2 },
        { question: "Magnet menarik benda yang terbuat dari...", options: ["Kayu", "Plastik", "Besi", "Karet"], correctAnswer: 2 },
        // SMP Level
        { question: "Satuan kuat arus listrik adalah...", options: ["Volt", "Ampere", "Watt", "Ohm"], correctAnswer: 1 },
        { question: "Zat yang mempercepat reaksi kimia disebut...", options: ["Katalis", "Enzim", "Reaktan", "Produk"], correctAnswer: 0 },
        { question: "Lambang unsur Oksigen adalah...", options: ["H", "O", "C", "N"], correctAnswer: 1 },
        { question: "Perubahan wujud padat ke gas disebut...", options: ["Mencair", "Menyublim", "Menguap", "Membeku"], correctAnswer: 1 },
        { question: "Organ penyaring darah pada manusia...", options: ["Jantung", "Hati", "Ginjal", "Paru-paru"], correctAnswer: 2 },
        // SMK/SMA Level
        { question: "Hukum Newton I dikenal sebagai hukum...", options: ["Aksi-Reaksi", "Kekekalan Energi", "Inersia", "Gravitasi"], correctAnswer: 2 },
        { question: "Rumus kimia Asam Sulfat adalah...", options: ["HCl", "H2SO4", "NaCl", "H2O"], correctAnswer: 1 },
        { question: "Partikel penyusun inti atom adalah...", options: ["Proton & Elektron", "Proton & Neutron", "Neutron & Elektron", "Elektron Saja"], correctAnswer: 1 },
        { question: "Besaran vektor memiliki...", options: ["Nilai saja", "Arah saja", "Nilai dan Arah", "Tidak keduanya"], correctAnswer: 2 },
        { question: "Energi kinetik dipengaruhi oleh...", options: ["Massa & Tinggi", "Massa & Kecepatan", "Gaya & Jarak", "Daya & Waktu"], correctAnswer: 1 },
        // Campuran Tambahan
        { question: "Sifat bayangan pada cermin datar adalah...", options: ["Nyata, terbalik", "Maya, tegak", "Nyata, tegak", "Maya, terbalik"], correctAnswer: 1 },
        { question: "PH air netral adalah...", options: ["0", "7", "14", "10"], correctAnswer: 1 },
        { question: "Lapisan ozon melindungi bumi dari...", options: ["Sinar UV", "Meteor", "Hujan Asam", "Angin"], correctAnswer: 0 },
        { question: "Hewan berdarah dingin disebut...", options: ["Homoioterm", "Poikiloterm", "Mamalia", "Aves"], correctAnswer: 1 },
        { question: "Alat pengukur gempa bumi adalah...", options: ["Barometer", "Termometer", "Seismograf", "Anemometer"], correctAnswer: 2 }
    ],
    'history': [
        // SD Level
        { question: "Presiden pertama RI adalah...", options: ["Soeharto", "Soekarno", "Habibie", "Jokowi"], correctAnswer: 1 },
        { question: "Tanggal kemerdekaan Indonesia...", options: ["17 Agustus 1945", "28 Oktober 1928", "21 April 1879", "10 November 1945"], correctAnswer: 0 },
        { question: "Ibukota Jawa Timur adalah...", options: ["Bandung", "Semarang", "Surabaya", "Malang"], correctAnswer: 2 },
        { question: "Lagu Indonesia Raya diciptakan oleh...", options: ["W.R. Supratman", "Ismail Marzuki", "Ibu Sud", "C. Simanjuntak"], correctAnswer: 0 },
        { question: "Lambang negara Indonesia...", options: ["Bintang", "Garuda Pancasila", "Pohon Beringin", "Banteng"], correctAnswer: 1 },
        // SMP Level
        { question: "Kerajaan Hindu tertua di Indonesia...", options: ["Majapahit", "Kutai", "Tarumanegara", "Sriwijaya"], correctAnswer: 1 },
        { question: "Organisasi Budi Utomo berdiri tahun...", options: ["1908", "1928", "1945", "1966"], correctAnswer: 0 },
        { question: "Perang Diponegoro terjadi di...", options: ["Sumatera", "Jawa", "Sulawesi", "Kalimantan"], correctAnswer: 1 },
        { question: "Benua terluas di dunia adalah...", options: ["Afrika", "Amerika", "Asia", "Eropa"], correctAnswer: 2 },
        { question: "Negara yang pernah menjajah Indonesia 3,5 abad...", options: ["Jepang", "Inggris", "Belanda", "Portugis"], correctAnswer: 2 },
        // SMK/SMA Level
        { question: "Peristiwa Rengasdengklok bertujuan...", options: ["Mendesak Proklamasi", "Melawan Jepang", "Menyusun UUD", "Memilih Presiden"], correctAnswer: 0 },
        { question: "Supersemar dikeluarkan pada tahun...", options: ["1965", "1966", "1967", "1998"], correctAnswer: 1 },
        { question: "Revolusi Perancis meletus tahun...", options: ["1789", "1889", "1945", "1914"], correctAnswer: 0 },
        { question: "Organisasi PBB didirikan setelah...", options: ["Perang Dunia I", "Perang Dunia II", "Perang Dingin", "Perang Teluk"], correctAnswer: 1 },
        { question: "Tokoh proklamator Indonesia...", options: ["Soekarno-Hatta", "Soekarno-Syahrir", "Hatta-Syahrir", "Soeharto-Nasution"], correctAnswer: 0 },
        // Campuran Tambahan
        { question: "Candi Borobudur bercorak agama...", options: ["Hindu", "Buddha", "Islam", "Konghucu"], correctAnswer: 1 },
        { question: "Sumpah Pemuda diikrarkan tanggal...", options: ["1 Juni", "17 Agustus", "28 Oktober", "10 November"], correctAnswer: 2 },
        { question: "Mata uang negara Jepang...", options: ["Won", "Yuan", "Yen", "Baht"], correctAnswer: 2 },
        { question: "Gunung tertinggi di Indonesia...", options: ["Semeru", "Rinjani", "Kerinci", "Jaya Wijaya"], correctAnswer: 3 },
        { question: "G30S/PKI terjadi pada tahun...", options: ["1945", "1955", "1965", "1975"], correctAnswer: 2 }
    ],
    'english': [
        // SD Level
        { question: "'Cat' artinya...", options: ["Anjing", "Kucing", "Burung", "Ikan"], correctAnswer: 1 },
        { question: "Bahasa Inggris 'Merah'...", options: ["Blue", "Red", "Green", "Yellow"], correctAnswer: 1 },
        { question: "One, Two, Three, ...", options: ["Five", "Four", "Six", "Ten"], correctAnswer: 1 },
        { question: "Selamat Pagi in English...", options: ["Good Night", "Good Morning", "Good Bye", "Good Afternoon"], correctAnswer: 1 },
        { question: "My mother's sister is my...", options: ["Uncle", "Aunt", "Grandma", "Sister"], correctAnswer: 1 },
        // SMP Level
        { question: "Past tense of 'Go' is...", options: ["Goes", "Gone", "Went", "Going"], correctAnswer: 2 },
        { question: "She ... a beautiful song.", options: ["Sing", "Sings", "Singing", "Sang"], correctAnswer: 1 },
        { question: "The book is ... the table.", options: ["In", "On", "At", "To"], correctAnswer: 1 },
        { question: "Synonym of 'Big' is...", options: ["Small", "Large", "Tiny", "Short"], correctAnswer: 1 },
        { question: "We ... to school yesterday.", options: ["Walk", "Walks", "Walked", "Walking"], correctAnswer: 2 },
        // SMK/SMA Level
        { question: "If I ... rich, I would buy a car.", options: ["Am", "Was", "Were", "Been"], correctAnswer: 2 },
        { question: "He is interested ... learning coding.", options: ["On", "In", "At", "Of"], correctAnswer: 1 },
        { question: "The letter ... by him yesterday.", options: ["Writes", "Wrote", "Was written", "Is written"], correctAnswer: 2 },
        { question: "You better ... a doctor.", options: ["See", "To see", "Seeing", "Saw"], correctAnswer: 0 },
        { question: "Despite ... tired, he kept working.", options: ["He is", "Being", "Be", "Is"], correctAnswer: 1 },
        // Campuran Tambahan
        { question: "Antonym of 'Happy'...", options: ["Sad", "Glad", "Joy", "Fun"], correctAnswer: 0 },
        { question: "I have ... waiting for 2 hours.", options: ["Be", "Been", "Being", "Am"], correctAnswer: 1 },
        { question: "They ... playing football now.", options: ["Is", "Am", "Are", "Was"], correctAnswer: 2 },
        { question: "A place to borrow books is...", options: ["Market", "Library", "Cinema", "Hospital"], correctAnswer: 1 },
        { question: "Which one is a fruit?", options: ["Carrot", "Spinach", "Apple", "Potato"], correctAnswer: 2 }
    ]
};

// Function to get shuffled questions
const getQuestions = (subjectId, count = 10) => {
    if (!RAW_QUESTIONS[subjectId]) return [];
    
    // Deep copy to avoid modifying original array
    const questions = JSON.parse(JSON.stringify(RAW_QUESTIONS[subjectId]));
    
    // Shuffle and slice
    return shuffleArray(questions).slice(0, count).map((q, idx) => ({
        ...q,
        id: idx + 1 // Re-index for UI consistency
    }));
};