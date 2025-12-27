import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Package, 
  Swords, 
  Scale, 
  Scroll, 
  Skull, 
  Flag, 
  ChevronRight, 
  BookOpen,
  RefreshCw
} from 'lucide-react';

// --- DATA: SCENARIOS (30 Skenario Sejarah) ---
const ORIGINAL_SCENARIOS = [
  {
    id: 1,
    title: "Kebangkitan Nasional",
    text: "Para pemuda mulai mendirikan organisasi modern seperti Budi Utomo. Bagaimana sikap kita?",
    choices: [
      { text: "Fokus Pendidikan", stats: { rakyat: 15, logistik: -5, militer: -5, diplomasi: 10 }, outcome: "Rakyat semakin cerdas, namun dana tersedot untuk sekolah." },
      { text: "Galang Dana Politik", stats: { rakyat: 5, logistik: 10, militer: 0, diplomasi: 5 }, outcome: "Kas pergerakan aman, namun pergerakan masih elitis." }
    ]
  },
  {
    id: 2,
    title: "Sumpah Pemuda 1928",
    text: "Kongres Pemuda II digelar. Perlu satu bahasa persatuan.",
    choices: [
      { text: "Ikrar Satu Nusa", stats: { rakyat: 20, logistik: -5, militer: 0, diplomasi: 15 }, outcome: "Semangat persatuan membara di seluruh nusantara!" },
      { text: "Fokus Strategi Wilayah", stats: { rakyat: 5, logistik: 0, militer: 10, diplomasi: -5 }, outcome: "Persatuan agak renggang, namun peta kekuatan lebih jelas." }
    ]
  },
  {
    id: 3,
    title: "Ancaman Romusha",
    text: "Jepang meminta tenaga kerja paksa untuk proyek pertahanan mereka.",
    choices: [
      { text: "Tolak Mentah-mentah", stats: { rakyat: 10, logistik: -10, militer: -15, diplomasi: -10 }, outcome: "Rakyat terlindungi, tapi Jepang marah besar. Militer ditekan." },
      { text: "Setor Nama Palsu", stats: { rakyat: -10, logistik: 0, militer: 5, diplomasi: 5 }, outcome: "Sebagian rakyat menderita, tapi kita bisa menyusupkan mata-mata." }
    ]
  },
  {
    id: 4,
    title: "Pembentukan PETA",
    text: "Jepang membentuk Pembela Tanah Air. Ini kesempatan belajar militer?",
    choices: [
      { text: "Masuk & Berlatih", stats: { rakyat: 0, logistik: -5, militer: 20, diplomasi: 0 }, outcome: "Kita mendapatkan kemampuan tempur modern!" },
      { text: "Boikot", stats: { rakyat: 5, logistik: 0, militer: -10, diplomasi: 5 }, outcome: "Kita kehilangan akses senjata, tapi ideologi tetap murni." }
    ]
  },
  {
    id: 5,
    title: "Peristiwa Rengasdengklok",
    text: "Golongan muda mendesak Soekarno-Hatta segera proklamasi.",
    choices: [
      { text: "Ikuti Pemuda", stats: { rakyat: 10, logistik: 0, militer: 5, diplomasi: -5 }, outcome: "Proklamasi dipercepat! Risiko konflik dengan Jepang meningkat." },
      { text: "Tunggu PPKI", stats: { rakyat: -10, logistik: 5, militer: -5, diplomasi: 10 }, outcome: "Rakyat kecewa karena dianggap lamban, tapi prosedur aman." }
    ]
  },
  {
    id: 6,
    title: "Proklamasi 17 Agustus",
    text: "Naskah proklamasi telah diketik. Di mana kita bacakan?",
    choices: [
      { text: "Pegangsaan Timur", stats: { rakyat: 25, logistik: 0, militer: 5, diplomasi: 10 }, outcome: "MERDEKA! Kabar menyebar ke seluruh penjuru." },
      { text: "Lapangan Ikada", stats: { rakyat: 15, logistik: -5, militer: 10, diplomasi: -5 }, outcome: "Terlalu berisiko bentrok dengan Jepang, tapi massa lebih banyak." }
    ]
  },
  {
    id: 7,
    title: "Rapat Raksasa Ikada",
    text: "Rakyat ingin bertemu pemimpinnya. Jepang menjaga ketat dengan bayonet.",
    choices: [
      { text: "Bubarkan Massa", stats: { rakyat: -5, logistik: 5, militer: 0, diplomasi: 15 }, outcome: "Pertumpahan darah dihindari, dunia melihat kita tertib." },
      { text: "Lawan Jepang", stats: { rakyat: -20, logistik: -10, militer: 10, diplomasi: -10 }, outcome: "Banyak korban jiwa, tapi semangat perlawanan meledak." }
    ]
  },
  {
    id: 8,
    title: "Pertempuran Surabaya",
    text: "Ultimatum Inggris: 'Menyerah atau Hancur'.",
    choices: [
      { text: "Merdeka atau Mati!", stats: { rakyat: -15, logistik: -15, militer: 20, diplomasi: 5 }, outcome: "Surabaya membara! Dunia terkejut dengan keberanian kita." },
      { text: "Negosiasi Genjatan", stats: { rakyat: 5, logistik: 5, militer: -10, diplomasi: 10 }, outcome: "Kota selamat, tapi moral pejuang merosot tajam." }
    ]
  },
  {
    id: 9,
    title: "Perundingan Linggarjati",
    text: "Belanda hanya mengakui Jawa, Sumatera, Madura. Terima?",
    choices: [
      { text: "Terima Sementara", stats: { rakyat: -10, logistik: 10, militer: -5, diplomasi: 20 }, outcome: "Kita dapat waktu bernapas untuk menyusun kekuatan." },
      { text: "Tolak! Semua atau Tidak", stats: { rakyat: 10, logistik: -10, militer: 10, diplomasi: -20 }, outcome: "Perang berlanjut tanpa jeda. Logistik menipis." }
    ]
  },
  {
    id: 10,
    title: "Agresi Militer I",
    text: "Belanda melanggar perjanjian dan menyerang wilayah republik.",
    choices: [
      { text: "Perang Gerilya", stats: { rakyat: -10, logistik: -10, militer: 15, diplomasi: 5 }, outcome: "Pasukan mundur ke hutan. Pertahanan jangka panjang dimulai." },
      { text: "Bertahan di Kota", stats: { rakyat: -20, logistik: -5, militer: -10, diplomasi: 0 }, outcome: "Kita kalah persenjataan. Kota jatuh, banyak korban." }
    ]
  },
  {
    id: 11,
    title: "Perjanjian Renville",
    text: "Wilayah kita semakin sempit. Garis Van Mook membatasi gerak.",
    choices: [
      { text: "Tanda Tangani", stats: { rakyat: -15, logistik: 5, militer: -10, diplomasi: 15 }, outcome: "Pasukan Siliwangi harus hijrah. Rakyat kecewa berat." },
      { text: "Lanjutkan Perang", stats: { rakyat: 5, logistik: -20, militer: 5, diplomasi: -25 }, outcome: "Kita dikucilkan dunia internasional. Embargo mencekik." }
    ]
  },
  {
    id: 12,
    title: "Pemberontakan PKI Madiun",
    text: "Musso memproklamirkan Republik Soviet Indonesia di tengah perang.",
    choices: [
      { text: "Tumpas Segera", stats: { rakyat: -5, logistik: -10, militer: 5, diplomasi: 15 }, outcome: "Fokus terpecah, tapi ancaman internal berhasil diredam. AS senang." },
      { text: "Ajak Berunding", stats: { rakyat: -10, logistik: 0, militer: -10, diplomasi: -10 }, outcome: "Mereka menolak. Kekacauan meluas, Belanda tertawa." }
    ]
  },
  {
    id: 13,
    title: "Agresi Militer II",
    text: "Yogyakarta diserang! Soekarno-Hatta ditawan.",
    choices: [
      { text: "Bentuk PDRI", stats: { rakyat: 5, logistik: 5, militer: 5, diplomasi: 20 }, outcome: "Pemerintahan darurat di Bukittinggi menjaga eksistensi negara." },
      { text: "Menyerah Terhormat", stats: { rakyat: -30, logistik: 0, militer: -20, diplomasi: -20 }, outcome: "Moral hancur. Dunia mengira Indonesia sudah tamat." }
    ]
  },
  {
    id: 14,
    title: "Serangan Umum 1 Maret",
    text: "Letkol Soeharto merencanakan serangan kejutan di Yogya.",
    choices: [
      { text: "Serang Siang Hari", stats: { rakyat: 10, logistik: -5, militer: 15, diplomasi: 25 }, outcome: "6 jam menguasai Yogya! Mata dunia terbuka: TNI masih ada." },
      { text: "Sabotase Malam", stats: { rakyat: 5, logistik: -5, militer: 5, diplomasi: 5 }, outcome: "Gangguan kecil. Tidak cukup untuk berita internasional." }
    ]
  },
  {
    id: 15,
    title: "Konferensi Meja Bundar",
    text: "Belanda mau menyerahkan kedaulatan, tapi kita harus bayar utang Hindia Belanda.",
    choices: [
      { text: "Setuju Bayar", stats: { rakyat: -5, logistik: -25, militer: 0, diplomasi: 30 }, outcome: "Kedaulatan di tangan! Tapi ekonomi kita terbebani hutang lama." },
      { text: "Tolak Bayar", stats: { rakyat: 10, logistik: 10, militer: 5, diplomasi: -30 }, outcome: "Perundingan gagal. Perang lagi? Rakyat sudah lelah." }
    ]
  },
  {
    id: 16,
    title: "Hiperinflasi",
    text: "Mata uang NICA dan ORI beredar. Harga beras menggila.",
    choices: [
      { text: "Cetak Uang ORI", stats: { rakyat: 5, logistik: 10, militer: 0, diplomasi: -5 }, outcome: "Inflasi makin tinggi, tapi kita punya mata uang berdaulat." },
      { text: "Barter Barang", stats: { rakyat: -10, logistik: -5, militer: 0, diplomasi: 0 }, outcome: "Ekonomi melambat, sulit membiayai perjuangan." }
    ]
  },
  {
    id: 17,
    title: "Blokade Laut Belanda",
    text: "Kapal kita tak bisa keluar. Obat-obatan dan senjata menipis.",
    choices: [
      { text: "Penyelundupan", stats: { rakyat: 5, logistik: 15, militer: 5, diplomasi: 0 }, outcome: "Risiko tinggi tertangkap, tapi bantuan dari Singapura masuk." },
      { text: "Diplomasi Beras", stats: { rakyat: -5, logistik: -10, militer: 0, diplomasi: 20 }, outcome: "Kirim beras ke India. India membalas dengan dukungan obat & politik." }
    ]
  },
  {
    id: 18,
    title: "Bandung Lautan Api",
    text: "Sekutu menuntut Bandung dikosongkan. Gudang mesiu ada di sana.",
    choices: [
      { text: "Bakar Kota", stats: { rakyat: -15, logistik: -20, militer: 10, diplomasi: 5 }, outcome: "Kota hangus. Sekutu tidak dapat apa-apa. Pengorbanan besar." },
      { text: "Serahkan Kota", stats: { rakyat: 5, logistik: 10, militer: -15, diplomasi: -10 }, outcome: "Sekutu menjadikan Bandung markas besar. Posisi kita terancam." }
    ]
  },
  {
    id: 19,
    title: "Dukungan Sultan HB IX",
    text: "Keraton Yogyakarta menawarkan bantuan dana untuk republik.",
    choices: [
      { text: "Terima Bantuan", stats: { rakyat: 10, logistik: 25, militer: 5, diplomasi: 10 }, outcome: "Nafas perjuangan panjang! 6 Gulden emas menyelamatkan kita." },
      { text: "Mandiri", stats: { rakyat: 5, logistik: -10, militer: 0, diplomasi: 0 }, outcome: "Kita kesulitan dana operasional pemerintah." }
    ]
  },
  {
    id: 20,
    title: "Radio Rimba Raya",
    text: "Radio republik dibungkam. Perlu siaran dari hutan Aceh.",
    choices: [
      { text: "Siaran Gerilya", stats: { rakyat: 5, logistik: -5, militer: 0, diplomasi: 15 }, outcome: "'Indonesia Masih Ada!' Dunia mendengar suara kita." },
      { text: "Hemat Logistik", stats: { rakyat: -5, logistik: 5, militer: 0, diplomasi: -15 }, outcome: "Dunia mengira kita sudah menyerah." }
    ]
  },
  {
    id: 21,
    title: "Jenderal Sudirman Sakit",
    text: "Panglima Besar sakit paru-paru parah saat harus gerilya.",
    choices: [
      { text: "Tandu Beliau", stats: { rakyat: 10, logistik: -10, militer: 20, diplomasi: 0 }, outcome: "Simbol perlawanan tetap menyala! Moral pasukan tak tergoyahkan." },
      { text: "Istirahatkan", stats: { rakyat: -5, logistik: 5, militer: -20, diplomasi: 0 }, outcome: "Tanpa komando pusat, gerilya menjadi tidak terarah." }
    ]
  },
  {
    id: 22,
    title: "Pertempuran Ambarawa",
    text: "Sekutu ingkar janji. Kolonel Sudirman memimpin pengepungan.",
    choices: [
      { text: "Supit Urang", stats: { rakyat: -5, logistik: -10, militer: 15, diplomasi: 5 }, outcome: "Taktik jitu! Sekutu terusir dari Ambarawa." },
      { text: "Bertahan Defensif", stats: { rakyat: 0, logistik: -5, militer: -5, diplomasi: 0 }, outcome: "Pertempuran berlarut-larut tanpa hasil jelas." }
    ]
  },
  {
    id: 23,
    title: "Peristiwa Tiga Daerah",
    text: "Revolusi sosial di Brebes, Tegal, Pemalang. Pejabat lama dibantai.",
    choices: [
      { text: "Redam Kekerasan", stats: { rakyat: -5, logistik: 0, militer: -5, diplomasi: 10 }, outcome: "Ketertiban pulih, citra republik terjaga." },
      { text: "Biarkan 'Daulat Rakyat'", stats: { rakyat: 5, logistik: 5, militer: -10, diplomasi: -15 }, outcome: "Anarki meluas. Pemerintahan lokal lumpuh." }
    ]
  },
  {
    id: 24,
    title: "Konferensi Inter-Indonesia",
    text: "Kita perlu menyatukan suara dengan negara-negara boneka (BFO).",
    choices: [
      { text: "Rangkul BFO", stats: { rakyat: 0, logistik: 0, militer: 5, diplomasi: 15 }, outcome: "Solidaritas terbentuk. Belanda kehilangan bonekanya." },
      { text: "Musuhi Pengkhianat", stats: { rakyat: 10, logistik: 0, militer: 0, diplomasi: -10 }, outcome: "BFO tetap memihak Belanda di meja perundingan." }
    ]
  },
  {
    id: 25,
    title: "Puwokerto - Uang Palsu",
    text: "Belanda menyebar uang palsu untuk hancurkan ekonomi kita.",
    choices: [
      { text: "Edukasi Rakyat", stats: { rakyat: 5, logistik: -5, militer: 0, diplomasi: 5 }, outcome: "Rakyat waspada. Dampak bisa diminimalisir." },
      { text: "Razia Pasar", stats: { rakyat: -10, logistik: -5, militer: 5, diplomasi: 0 }, outcome: "Kepanikan terjadi. Pedagang takut berjualan." }
    ]
  },
  {
    id: 26,
    title: "Serangan Udara Pertama",
    text: "AURI ingin menyerang markas Belanda di Semarang dengan pesawat curian.",
    choices: [
      { text: "Izinkan Serangan", stats: { rakyat: 15, logistik: -5, militer: 10, diplomasi: 0 }, outcome: "Pengeboman sukses! Belanda kaget kita punya angkatan udara." },
      { text: "Terlalu Berisiko", stats: { rakyat: -5, logistik: 5, militer: -5, diplomasi: 0 }, outcome: "Pesawat selamat, tapi kesempatan pamer kekuatan hilang." }
    ]
  },
  {
    id: 27,
    title: "Diplomasi H. Agus Salim",
    text: "Mencari pengakuan kedaulatan dari negara-negara Arab.",
    choices: [
      { text: "Kirim Delegasi", stats: { rakyat: 0, logistik: -10, militer: 0, diplomasi: 25 }, outcome: "Mesir & Liga Arab mengakui Indonesia! Kemenangan diplomasi besar." },
      { text: "Fokus Dalam Negeri", stats: { rakyat: 5, logistik: 5, militer: 5, diplomasi: -10 }, outcome: "Kita kuat di dalam, tapi lemah di mata hukum internasional." }
    ]
  },
  {
    id: 28,
    title: "Pasukan Hantu Maut",
    text: "Laskar rakyat di Sumatera Utara berjuang tanpa seragam.",
    choices: [
      { text: "Integrasi ke TNI", stats: { rakyat: -5, logistik: -5, militer: 10, diplomasi: 5 }, outcome: "Disiplin meningkat, kekuatan tempur terorganisir." },
      { text: "Biarkan Otonom", stats: { rakyat: 5, logistik: 0, militer: 5, diplomasi: -5 }, outcome: "Semangat tinggi tapi sering terjadi salah koordinasi." }
    ]
  },
  {
    id: 29,
    title: "Mogok Kerja Buruh",
    text: "Buruh pelabuhan & kereta api mogok melayani Belanda.",
    choices: [
      { text: "Dukung Pemogokan", stats: { rakyat: 10, logistik: -10, militer: 5, diplomasi: 5 }, outcome: "Logistik Belanda macet total!" },
      { text: "Suruh Bekerja", stats: { rakyat: -15, logistik: 10, militer: 0, diplomasi: 0 }, outcome: "Ekonomi jalan, tapi kita dianggap kolaborator." }
    ]
  },
  {
    id: 30,
    title: "Merah Putih di Hotel Yamato",
    text: "Bendera Belanda dikibarkan. Rakyat marah.",
    choices: [
      { text: "Robek Birunya!", stats: { rakyat: 20, logistik: 0, militer: 10, diplomasi: -5 }, outcome: "Insiden bendera memicu api revolusi di Surabaya!" },
      { text: "Protes Resmi", stats: { rakyat: -10, logistik: 0, militer: -5, diplomasi: 5 }, outcome: "Jepang & Belanda mengabaikan protes kita." }
    ]
  }
];

// --- COMPONENTS & UTILS ---

// Helper untuk shuffle array (Fisher-Yates)
const shuffleArray = (array) => {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
};

// UI Components
const Button = ({ onClick, children, className = "", variant = "primary" }) => {
  const baseStyle = "font-serif font-bold py-3 px-6 border-2 border-stone-800 shadow-[4px_4px_0px_0px_rgba(28,25,23,1)] transition-all active:translate-y-1 active:shadow-none uppercase tracking-wider";
  const variants = {
    primary: "bg-stone-200 text-stone-900 hover:bg-red-700 hover:text-white",
    secondary: "bg-stone-100 text-stone-600 border-stone-600 hover:bg-stone-200",
    danger: "bg-red-700 text-white border-stone-900 hover:bg-red-800"
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

const StatBar = ({ label, value, icon: Icon, colorClass }) => (
  <div className="flex flex-col gap-1 w-full">
    <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-stone-700">
      <div className="flex items-center gap-1">
        <Icon size={14} /> {label}
      </div>
      <span>{value}/100</span>
    </div>
    <div className="h-4 w-full border-2 border-stone-800 bg-stone-300 relative">
      <div 
        className={`h-full border-r-2 border-stone-800 transition-all duration-500 ${value <= 20 ? 'bg-red-600 animate-pulse' : 'bg-stone-800'}`} 
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  </div>
);

const Card = ({ children, className = "" }) => (
  <div className={`bg-[#fffefb] border-2 border-stone-800 shadow-[8px_8px_0px_0px_rgba(41,37,36,1)] p-6 ${className}`}>
    {children}
  </div>
);

// --- MAIN GAME COMPONENT ---

export default function FajarKemerdekaan() {
  const [gameState, setGameState] = useState('intro'); // intro, difficulty, rules, playing, feedback, result
  const [deck, setDeck] = useState([]);
  const [cardIndex, setCardIndex] = useState(0);
  const [turn, setTurn] = useState(1);
  const [stats, setStats] = useState({ rakyat: 50, logistik: 50, militer: 50, diplomasi: 50 });
  const [difficulty, setDifficulty] = useState({ name: 'Medium', multiplier: 1.0 });
  const [feedbackData, setFeedbackData] = useState(null); // { narrative, changes, isGameOver, winOrLose }

  // Shuffle deck only once on mount
  useEffect(() => {
    setDeck(shuffleArray(ORIGINAL_SCENARIOS));
  }, []);

  const startGame = (diffName, startVal, mult) => {
    setDifficulty({ name: diffName, multiplier: mult });
    setStats({ rakyat: startVal, logistik: startVal, militer: startVal, diplomasi: startVal });
    setTurn(1);
    setCardIndex(0);
    // Re-shuffle deck for new game
    setDeck(shuffleArray(ORIGINAL_SCENARIOS));
    setGameState('rules');
  };

  const handleChoice = (choice) => {
    const { multiplier } = difficulty;
    
    // Calculate new stats
    const newStats = { ...stats };
    const changes = {};

    Object.keys(choice.stats).forEach(key => {
      // Apply multiplier to changes (positive or negative)
      // Round to avoid decimals
      const rawChange = choice.stats[key];
      const actualChange = Math.round(rawChange * multiplier);
      
      let newVal = newStats[key] + actualChange;
      // Cap at 100
      newVal = Math.min(100, newVal);
      
      newStats[key] = newVal;
      changes[key] = actualChange;
    });

    // Check Win/Loss logic
    const deadStats = Object.keys(newStats).filter(k => newStats[k] <= 0);
    const isDead = deadStats.length > 0;
    const isWin = !isDead && turn >= 20;
    
    // Prepare Feedback Modal Data
    setFeedbackData({
      narrative: choice.outcome,
      changes,
      newStats, // Store pending stats to apply AFTER feedback
      isGameOver: isDead || isWin,
      resultType: isDead ? 'DEFEAT' : (isWin ? 'VICTORY' : 'CONTINUE'),
      deadCause: deadStats[0] // Just take the first one that killed you
    });

    setGameState('feedback');
  };

  const proceedTurn = () => {
    if (!feedbackData) return;

    // Apply the stats
    setStats(feedbackData.newStats);

    if (feedbackData.resultType === 'DEFEAT' || feedbackData.resultType === 'VICTORY') {
      setGameState('result');
    } else {
      // Continue game
      setTurn(t => t + 1);
      setCardIndex(i => (i + 1) % deck.length); // Loop deck if exhausted (unlikely with 30 cards & 20 turns)
      setGameState('playing');
    }
  };

 const renderIntro = () => (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-4 text-center space-y-6 md:space-y-10 animate-in fade-in duration-700">
      
      {/* HEADER SECTION */}
      <div className="border-b-4 border-stone-900 pb-4 md:pb-6 inline-block max-w-full">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold uppercase tracking-tighter leading-tight md:leading-none mb-2 md:mb-4">
          Fajar<br className="hidden sm:block" /> Kemerdekaan
        </h1>
        <p className="text-stone-600 font-bold tracking-[0.2em] uppercase text-xs sm:text-sm md:text-base">
          Indonesia 1945 - 1949
        </p>
      </div>
      
      {/* QUOTE SECTION */}
      <div className="w-full max-w-[280px] sm:max-w-md mx-auto text-stone-800 text-base sm:text-lg md:text-xl leading-relaxed italic">
        "Nasib bangsa ini tidak akan berubah<br className="hidden sm:block"/> jika kita tidak mengubahnya sendiri."
      </div>
      
      {/* START BUTTON */}
      <div className="w-full sm:w-auto pt-4">
        <Button 
          onClick={() => setGameState('difficulty')} 
          className="w-full sm:w-auto px-8 py-6 text-lg md:text-xl h-auto shadow-lg hover:translate-y-[-2px] transition-all"
        >
          Mulai Perjuangan
        </Button>
      </div>

    </div>
  );

  const renderDifficulty = () => (
    <div className="w-full space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-3xl font-bold text-center border-b-2 border-stone-900 pb-4">Pilih Tingkat Kesulitan</h2>
      
      <div className="grid gap-4">
        <button 
          onClick={() => startGame('Mudah', 75, 0.5)}
          className="group relative bg-[#fffefb] border-2 border-stone-800 p-4 hover:bg-stone-200 text-left transition-all hover:-translate-y-1 shadow-[4px_4px_0px_0px_rgba(28,25,23,1)]"
        >
          <div className="flex justify-between items-center">
            <span className="font-bold text-xl uppercase">Mudah</span>
            <span className="text-stone-500 font-bold">75 STATS</span>
          </div>
          <p className="text-sm text-stone-600 mt-1 italic">Perubahan dampak setengah dari normal. Cocok untuk pemula.</p>
        </button>

        <button 
          onClick={() => startGame('Sedang', 50, 1.0)}
          className="group relative bg-[#fffefb] border-2 border-stone-800 p-4 hover:bg-stone-200 text-left transition-all hover:-translate-y-1 shadow-[4px_4px_0px_0px_rgba(28,25,23,1)]"
        >
          <div className="flex justify-between items-center">
            <span className="font-bold text-xl uppercase">Sedang</span>
            <span className="text-stone-500 font-bold">50 STATS</span>
          </div>
          <p className="text-sm text-stone-600 mt-1 italic">Tantangan sejarah yang sesungguhnya. Dampak normal.</p>
        </button>

        <button 
          onClick={() => startGame('Sulit', 35, 1.5)}
          className="group relative bg-[#fffefb] border-2 border-stone-800 p-4 hover:bg-red-50 text-left transition-all hover:-translate-y-1 shadow-[4px_4px_0px_0px_rgba(28,25,23,1)]"
        >
          <div className="flex justify-between items-center">
            <span className="font-bold text-xl uppercase text-red-800">Sulit</span>
            <span className="text-red-700 font-bold">35 STATS</span>
          </div>
          <p className="text-sm text-stone-600 mt-1 italic">Kondisi kritis pasca perang. Dampak 1.5x lebih berat.</p>
        </button>
      </div>
    </div>
  );

  const renderRules = () => (
    <Card className="w-full space-y-4 animate-in zoom-in-95 duration-300">
      <h2 className="text-2xl font-bold uppercase border-b-2 border-stone-800 pb-2">Instruksi Komando</h2>
      <ul className="space-y-3 text-sm md:text-base">
        <li className="flex gap-3">
          <RefreshCw className="shrink-0" />
          <span>Bertahanlah selama <strong>20 Giliran</strong> untuk mengamankan kemerdekaan.</span>
        </li>
        <li className="flex gap-3">
          <Skull className="shrink-0 text-red-700" />
          <span>Jangan biarkan Rakyat, Logistik, Militer, atau Diplomasi menyentuh <strong>0</strong>.</span>
        </li>
        <li className="flex gap-3">
          <BookOpen className="shrink-0" />
          <span>Setiap keputusan memiliki konsekuensi sejarah. Pilih dengan bijak.</span>
        </li>
      </ul>
      <Button onClick={() => setGameState('playing')} className="w-full mt-4" variant="danger">
        Siap Laksanakan!
      </Button>
    </Card>
  );

  const renderGame = () => {
    const currentScenario = deck[cardIndex];

    return (
      <div className="w-full max-w-xl mx-auto flex flex-col h-full animate-in fade-in duration-500">
        {/* Header Stats */}
        <div className="bg-stone-200 border-2 border-stone-800 p-3 mb-6 grid grid-cols-2 gap-x-6 gap-y-3 shadow-[4px_4px_0px_0px_rgba(28,25,23,1)]">
            <div className="col-span-2 flex justify-between items-center border-b-2 border-stone-400 pb-1 mb-1">
                <span className="font-bold text-xs uppercase tracking-widest">Turn: {turn}/20</span>
                <span className="font-bold text-xs uppercase tracking-widest">{difficulty.name}</span>
            </div>
            <StatBar label="Rakyat" value={stats.rakyat} icon={Users} />
            <StatBar label="Logistik" value={stats.logistik} icon={Package} />
            <StatBar label="Militer" value={stats.militer} icon={Swords} />
            <StatBar label="Diplomasi" value={stats.diplomasi} icon={Scale} />
        </div>

        {/* Card Scenario */}
        <div className="flex-grow flex flex-col justify-center mb-6 relative">
            <Card className="relative z-10 min-h-[300px] flex flex-col justify-between">
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold border border-stone-800 px-2 py-0.5 rounded-full bg-stone-200">
                            DOC-#{currentScenario.id}
                        </span>
                        <Flag size={20} className="text-stone-400" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-4 leading-tight font-serif">{currentScenario.title}</h3>
                    <p className="text-lg leading-relaxed text-stone-800 font-serif italic">
                        "{currentScenario.text}"
                    </p>
                </div>
                
                <div className="mt-8 border-t-2 border-stone-300 pt-4 flex justify-center">
                    <Scroll size={32} className="text-stone-300" />
                </div>
            </Card>
            
            {/* Card Stack Effect */}
            <div className="absolute top-2 left-2 w-full h-full bg-stone-200 border-2 border-stone-800 z-0"></div>
            <div className="absolute top-4 left-4 w-full h-full bg-stone-300 border-2 border-stone-800 -z-10"></div>
        </div>

        {/* Choices */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentScenario.choices.map((choice, idx) => (
                <button
                    key={idx}
                    onClick={() => handleChoice(choice)}
                    className="bg-stone-800 text-stone-100 p-4 border-2 border-transparent hover:border-stone-900 hover:bg-stone-100 hover:text-stone-900 transition-colors duration-200 text-sm md:text-base font-bold text-left shadow-lg flex items-center justify-between group"
                >
                    <span>{choice.text}</span>
                    <ChevronRight className="opacity-0 group-hover:opacity-100 transition-opacity" size={16} />
                </button>
            ))}
        </div>
      </div>
    );
  };

  const renderFeedback = () => {
    if (!feedbackData) return null;
    
    // Helper to render stat changes
    const renderChange = (key, val) => {
        if (val === 0) return null;
        const isPos = val > 0;
        return (
            <div key={key} className={`flex justify-between text-xs uppercase font-bold border-b border-stone-300 py-1 ${isPos ? 'text-green-700' : 'text-red-700'}`}>
                <span>{key}</span>
                <span>{isPos ? '+' : ''}{val}</span>
            </div>
        );
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/80 backdrop-blur-sm animate-in fade-in duration-200">
        <Card className="max-w-md w-full animate-in zoom-in-95 duration-300 border-4 border-double">
            <h3 className="text-xl font-bold uppercase mb-4 border-b-2 border-stone-800 pb-2">Laporan Intelijen</h3>
            
            <p className="text-lg italic mb-6 font-serif">
                "{feedbackData.narrative}"
            </p>

            <div className="bg-stone-100 p-3 border border-stone-300 mb-6">
                <p className="text-xs font-bold text-stone-500 mb-2 uppercase tracking-widest">Dampak Kebijakan:</p>
                {Object.entries(feedbackData.changes).map(([k, v]) => renderChange(k, v))}
            </div>

            <Button onClick={proceedTurn} className="w-full" variant={feedbackData.resultType === 'DEFEAT' ? 'danger' : 'primary'}>
                {feedbackData.resultType === 'CONTINUE' ? 'Lanjut Giliran Berikutnya' : 'Lihat Hasil Akhir'}
            </Button>
        </Card>
      </div>
    );
  };

  const renderResult = () => {
    const isWin = feedbackData.resultType === 'VICTORY';
    
    return (
      <div className="text-center space-y-6 animate-in zoom-in-95 duration-500">
        <div className="inline-block p-6 border-4 border-stone-900 bg-stone-200 shadow-[12px_12px_0px_0px_rgba(28,25,23,1)]">
            {isWin ? (
                <Flag size={64} className="mx-auto text-green-700 mb-4" />
            ) : (
                <Skull size={64} className="mx-auto text-red-700 mb-4" />
            )}
            
            <h2 className="text-4xl md:text-5xl font-bold uppercase mb-2">
                {isWin ? "MERDEKA!" : "GUGUR"}
            </h2>
            
            <p className="font-bold tracking-widest uppercase text-stone-600 mb-4">
                {isWin ? "Kedaulatan Penuh Tercapai" : `Republik Runtuh: ${feedbackData.deadCause} Habis`}
            </p>

            <div className="text-left bg-[#fffefb] p-4 border-2 border-stone-800 text-sm md:text-base max-w-sm mx-auto font-serif">
                {isWin 
                    ? "Berkat kepemimpinan yang bijak, Indonesia berhasil melewati masa kritis revolusi fisik. Dunia internasional mengakui kedaulatan kita."
                    : "Perjuangan terhenti di tengah jalan. Sejarah mungkin akan mencatat kita sebagai pemberontakan yang gagal. Namun semangat tak pernah mati."
                }
            </div>
        </div>

        <Button onClick={() => setGameState('intro')} variant="primary" className="mt-8">
            <div className="flex items-center gap-2">
                <RefreshCw size={18} />
                <span>Ulangi Sejarah</span>
            </div>
        </Button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 font-serif flex flex-col items-center justify-center p-4 selection:bg-red-200 selection:text-red-900 overflow-hidden relative">
        {/* Background Texture/Noise Effect (CSS pattern simulated) */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        
        {/* Content Container */}
        <div className="relative z-10 w-full max-w-xl">
            {gameState === 'intro' && renderIntro()}
            {gameState === 'difficulty' && renderDifficulty()}
            {gameState === 'rules' && renderRules()}
            {gameState === 'playing' && renderGame()}
            {gameState === 'result' && renderResult()}
        </div>

        {/* Modal Overlay */}
        {gameState === 'feedback' && renderFeedback()}
    </div>
  );
}