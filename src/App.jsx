import { useState, useEffect, useRef } from "react";

const CAREERS = [
  {
    id: "engineering",
    icon: "⚙️",
    title: "Engineering",
    stream: "Science (PCM)",
    desc: "Design, build, and innovate technology and infrastructure.",
    subjects: ["Physics", "Chemistry", "Math"],
    salary: "₹4L – ₹40L+",
    opportunities: ["Software Engineer", "Civil Engineer", "Mechanical Engineer", "Aerospace Engineer"],
    skills: ["Problem Solving", "Mathematics", "Logical Thinking", "Coding"],
    exams: ["JEE Main", "JEE Advanced", "BITSAT", "VITEEE"],
    topColleges: ["IIT Bombay", "IIT Delhi", "NIT Trichy", "BITS Pilani"],
    scope: "Extremely high demand globally, especially in software and AI.",
    color: "#06b6d4",
  },
  {
    id: "medical",
    icon: "🏥",
    title: "Medical",
    stream: "Science (PCB)",
    desc: "Heal, diagnose, and improve human health and wellbeing.",
    subjects: ["Biology", "Chemistry", "Physics"],
    salary: "₹5L – ₹50L+",
    opportunities: ["Doctor", "Surgeon", "Dentist", "Pharmacist", "Nurse"],
    skills: ["Empathy", "Biology", "Precision", "Decision Making"],
    exams: ["NEET", "AIIMS", "JIPMER"],
    topColleges: ["AIIMS Delhi", "CMC Vellore", "KEM Mumbai", "PGIMER"],
    scope: "Always in demand; specializations in surgery, cardiology, oncology.",
    color: "#10b981",
  },
  {
    id: "commerce",
    icon: "📊",
    title: "Commerce & Finance",
    stream: "Commerce",
    desc: "Master finance, business, and economic systems.",
    subjects: ["Accountancy", "Economics", "Business Studies", "Math"],
    salary: "₹3L – ₹30L+",
    opportunities: ["CA", "Investment Banker", "CFO", "Financial Analyst"],
    skills: ["Numeracy", "Analytical Thinking", "Communication", "Finance"],
    exams: ["CA Foundation", "CLAT", "CAT", "CUET"],
    topColleges: ["SRCC Delhi", "LSE", "IIM Ahmedabad", "NMIMS Mumbai"],
    scope: "Core of every business; finance professionals always needed.",
    color: "#f59e0b",
  },
  {
    id: "arts",
    icon: "🎨",
    title: "Arts & Humanities",
    stream: "Arts/Humanities",
    desc: "Explore language, culture, history, and human expression.",
    subjects: ["History", "Political Science", "Literature", "Psychology"],
    salary: "₹2.5L – ₹20L+",
    opportunities: ["Civil Servant", "Journalist", "Psychologist", "Author", "Teacher"],
    skills: ["Communication", "Critical Thinking", "Creativity", "Research"],
    exams: ["UPSC", "CLAT", "CUET", "NDA"],
    topColleges: ["JNU Delhi", "DU", "Jadavpur University", "Hyderabad University"],
    scope: "Civil services, media, education, and social impact careers.",
    color: "#8b5cf6",
  },
  {
    id: "law",
    icon: "⚖️",
    title: "Law",
    stream: "Any Stream",
    desc: "Understand and practice the legal systems that govern society.",
    subjects: ["Legal Studies", "Political Science", "English"],
    salary: "₹3L – ₹60L+",
    opportunities: ["Advocate", "Corporate Lawyer", "Judge", "Legal Advisor"],
    skills: ["Argumentation", "Research", "Communication", "Ethics"],
    exams: ["CLAT", "AILET", "LSAT India", "DU LLB"],
    topColleges: ["NLU Delhi", "NALSAR Hyderabad", "NLS Bangalore", "Symbiosis Law"],
    scope: "High growth in corporate, IP, and tech law domains.",
    color: "#ec4899",
  },
  {
    id: "animation",
    icon: "🎮",
    title: "Animation & Gaming",
    stream: "Any Stream",
    desc: "Create immersive digital experiences through art and code.",
    subjects: ["Art", "Computer Science", "Mathematics"],
    salary: "₹3L – ₹25L+",
    opportunities: ["Game Developer", "3D Animator", "VFX Artist", "UI Designer"],
    skills: ["Creativity", "Drawing", "Software Tools", "Storytelling"],
    exams: ["NID", "NIFT", "CEED", "Arena/MAAC Entrance"],
    topColleges: ["NID Ahmedabad", "Arena Animation", "MAAC", "DSK Supinfocom"],
    scope: "Booming with OTT, gaming industry and metaverse growth.",
    color: "#f97316",
  },
  {
    id: "govtjobs",
    icon: "🏛️",
    title: "Government Jobs",
    stream: "Any Stream",
    desc: "Serve the nation through public administration and services.",
    subjects: ["General Studies", "Aptitude", "Language"],
    salary: "₹2.5L – ₹15L+ (+ perks)",
    opportunities: ["IAS/IPS", "Bank PO", "SSC CGL", "Defence Officer"],
    skills: ["Dedication", "Leadership", "Ethics", "Current Affairs"],
    exams: ["UPSC", "SSC", "IBPS", "State PSC"],
    topColleges: ["LBSNAA Mussourie", "NDA Pune", "IPS Academy Hyderabad"],
    scope: "Job security, pension, prestige — always relevant.",
    color: "#14b8a6",
  },
  {
    id: "fashion",
    icon: "👗",
    title: "Fashion Designing",
    stream: "Any Stream",
    desc: "Shape the future of clothing, style, and textile innovation.",
    subjects: ["Art", "Design", "Textile Science"],
    salary: "₹2.5L – ₹20L+",
    opportunities: ["Fashion Designer", "Stylist", "Textile Designer", "Brand Manager"],
    skills: ["Creativity", "Sketching", "Trend Analysis", "Stitching"],
    exams: ["NIFT", "NID", "Pearl Academy", "IIAD"],
    topColleges: ["NIFT Delhi", "Pearl Academy", "Symbiosis Institute", "JD Institute"],
    scope: "Indian fashion industry growing rapidly; export market huge.",
    color: "#d946ef",
  },
  {
    id: "digitalmarketing",
    icon: "📱",
    title: "Digital Marketing",
    stream: "Any Stream",
    desc: "Drive business growth through online channels and strategy.",
    subjects: ["Business", "Communication", "Computer Basics"],
    salary: "₹2.5L – ₹20L+",
    opportunities: ["SEO Expert", "Social Media Manager", "Content Creator", "Growth Hacker"],
    skills: ["Creativity", "Analytics", "Communication", "Tech Savvy"],
    exams: ["Google Certifications", "HubSpot", "CUET for BBA"],
    topColleges: ["IIM", "ISB", "MICA Ahmedabad", "Manipal"],
    scope: "Every business needs digital presence — massive demand.",
    color: "#06b6d4",
  },
  {
    id: "datascience",
    icon: "🤖",
    title: "Data Science & AI",
    stream: "Science (PCM) or Commerce with Math",
    desc: "Extract insights from data to power intelligent systems.",
    subjects: ["Math", "Statistics", "Computer Science"],
    salary: "₹6L – ₹50L+",
    opportunities: ["Data Scientist", "ML Engineer", "AI Researcher", "Data Analyst"],
    skills: ["Python", "Statistics", "Machine Learning", "Critical Thinking"],
    exams: ["JEE", "GATE", "CUET", "DSAT"],
    topColleges: ["IIT Madras", "IIIT Hyderabad", "IISc Bangalore", "ISI Kolkata"],
    scope: "Fastest growing field globally; AI is everywhere.",
    color: "#3b82f6",
  },
  {
    id: "aviation",
    icon: "✈️",
    title: "Aviation",
    stream: "Science (PCM)",
    desc: "Take to the skies as pilot, engineer, or aviation manager.",
    subjects: ["Physics", "Math", "English"],
    salary: "₹5L – ₹60L+",
    opportunities: ["Commercial Pilot", "Air Traffic Controller", "Aircraft Engineer", "Cabin Crew"],
    skills: ["Precision", "Decision Making", "Physics", "Communication"],
    exams: ["NDA", "DGCA CPL", "BCAS Security"],
    topColleges: ["Indira Gandhi RGNATA", "Orient Flights", "Bombay Flying Club", "CAE"],
    scope: "Aviation sector recovering and expanding post-pandemic.",
    color: "#0ea5e9",
  },
  {
    id: "hotel",
    icon: "🏨",
    title: "Hotel Management",
    stream: "Any Stream",
    desc: "Lead hospitality operations in hotels, resorts, and restaurants.",
    subjects: ["English", "Business Studies", "Home Science"],
    salary: "₹2.5L – ₹20L+",
    opportunities: ["Hotel Manager", "Chef", "Event Planner", "Restaurant Manager"],
    skills: ["Communication", "Hospitality", "Cooking", "Management"],
    exams: ["NCHM JEE", "IHM Entrance", "AIMA UGAT"],
    topColleges: ["IHM Delhi", "IHM Mumbai", "Welcomgroup Graduate School", "IHM Hyderabad"],
    scope: "Tourism and hospitality is India's fastest growing service sector.",
    color: "#f59e0b",
  },
];

const QUIZ_QUESTIONS = [
  {
    q: "Which subject do you enjoy the most?",
    options: ["Mathematics & Science", "Biology & Chemistry", "History & Literature", "Art & Design", "Economics & Business"],
    key: "subject",
  },
  {
    q: "How do you prefer to spend your free time?",
    options: ["Solving puzzles or coding", "Reading or writing", "Drawing or creating", "Helping or teaching others", "Watching news or debating"],
    key: "hobby",
  },
  {
    q: "What kind of work environment do you prefer?",
    options: ["Tech office / lab", "Outdoor / hospital", "Court / office", "Creative studio", "Government building"],
    key: "environment",
  },
  {
    q: "How would your friends describe you?",
    options: ["Analytical & logical", "Caring & empathetic", "Creative & artistic", "Leader & confident", "Curious & bookworm"],
    key: "personality",
  },
  {
    q: "What motivates you most?",
    options: ["Building things that work", "Helping people heal", "Creating beautiful art", "Making money & business", "Serving the country"],
    key: "motivation",
  },
  {
    q: "Rate your comfort with technology (1=Low, 5=High)",
    options: ["1 – Not comfortable", "2 – Basic use", "3 – Moderate", "4 – Good with tech", "5 – Love technology"],
    key: "techComfort",
  },
  {
    q: "What's your leadership style?",
    options: ["Lead with logic", "Lead with empathy", "Lead with vision/creativity", "Prefer to work alone", "Lead through authority"],
    key: "leadership",
  },
];

const AFFIRMATIONS = [
  "You are capable of achieving great things! 🌟",
  "Every expert was once a beginner. Keep going! 💪",
  "Your future is bright and full of possibilities! ☀️",
  "Believe in yourself — you are stronger than you think! 🦋",
  "One step at a time, you'll reach your destination! 🚀",
  "Your hard work today builds your dream tomorrow! 🎯",
  "You are smart, you are worthy, you are enough! ✨",
];

function getCareerRecommendation(answers) {
  const scores = {
    engineering: 0, medical: 0, arts: 0, commerce: 0,
    animation: 0, law: 0, govtjobs: 0, datascience: 0,
  };
  if (answers.subject === "Mathematics & Science") { scores.engineering += 3; scores.datascience += 2; }
  if (answers.subject === "Biology & Chemistry") { scores.medical += 3; }
  if (answers.subject === "History & Literature") { scores.arts += 3; scores.law += 2; }
  if (answers.subject === "Art & Design") { scores.animation += 3; }
  if (answers.subject === "Economics & Business") { scores.commerce += 3; }
  if (answers.hobby === "Solving puzzles or coding") { scores.engineering += 2; scores.datascience += 3; }
  if (answers.hobby === "Drawing or creating") { scores.animation += 3; }
  if (answers.hobby === "Helping or teaching others") { scores.medical += 2; scores.arts += 1; }
  if (answers.hobby === "Watching news or debating") { scores.law += 3; scores.govtjobs += 2; }
  if (answers.motivation === "Building things that work") { scores.engineering += 2; }
  if (answers.motivation === "Helping people heal") { scores.medical += 3; }
  if (answers.motivation === "Creating beautiful art") { scores.animation += 2; }
  if (answers.motivation === "Making money & business") { scores.commerce += 3; }
  if (answers.motivation === "Serving the country") { scores.govtjobs += 3; scores.law += 1; }
  if (answers.techComfort === "5 – Love technology") { scores.datascience += 2; scores.engineering += 2; }
  if (answers.leadership === "Lead through authority") { scores.govtjobs += 2; scores.law += 1; }
  if (answers.leadership === "Lead with vision/creativity") { scores.animation += 2; }
  const top = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  return CAREERS.find(c => c.id === top) || CAREERS[0];
}

export default function App() {
  const [page, setPage] = useState("home");
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizResult, setQuizResult] = useState(null);
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [breathPhase, setBreathPhase] = useState("idle");
  const [breathCount, setBreathCount] = useState(0);
  const [meditTimer, setMeditTimer] = useState(0);
  const [meditRunning, setMeditRunning] = useState(false);
  const [affirmIdx, setAffirmIdx] = useState(0);
  const [toast, setToast] = useState(null);
  const [savedCareers, setSavedCareers] = useState([]);
  const [darkParticles] = useState(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      speed: Math.random() * 20 + 10,
    }))
  );
  const meditRef = useRef(null);
  const breathRef = useRef(null);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const filteredCareers = CAREERS.filter(c =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.stream.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    if (meditRunning) {
      meditRef.current = setInterval(() => setMeditTimer(t => t + 1), 1000);
    } else {
      clearInterval(meditRef.current);
    }
    return () => clearInterval(meditRef.current);
  }, [meditRunning]);

  const startBreathing = () => {
    setBreathPhase("inhale");
    setBreathCount(0);
    let count = 0;
    let phase = "inhale";
    const cycle = () => {
      if (count >= 12) { setBreathPhase("idle"); setBreathCount(0); showToast("Breathing exercise complete! 🌬️"); return; }
      if (phase === "inhale") { setBreathPhase("hold"); phase = "hold"; breathRef.current = setTimeout(cycle, 4000); }
      else if (phase === "hold") { setBreathPhase("exhale"); phase = "exhale"; breathRef.current = setTimeout(cycle, 4000); }
      else { phase = "inhale"; count++; setBreathCount(count); setBreathPhase("inhale"); breathRef.current = setTimeout(cycle, 4000); }
    };
    breathRef.current = setTimeout(cycle, 4000);
  };

  const handleSaveCareer = (career) => {
    setSavedCareers(prev => prev.find(c => c.id === career.id) ? prev.filter(c => c.id !== career.id) : [...prev, career]);
    showToast(savedCareers.find(c => c.id === career.id) ? "Removed from saved" : "Career saved! 💾");
  };

  const handleQuizSubmit = () => {
    const result = getCareerRecommendation(quizAnswers);
    setQuizResult(result);
    showToast("Quiz complete! Here's your result 🎉");
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "careers", label: "Careers" },
    { id: "quiz", label: "Career Quiz" },
    { id: "stress", label: "Stress Relief" },
    { id: "dashboard", label: "Dashboard" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#020817", color: "#e2e8f0", fontFamily: "'Syne', 'Space Grotesk', system-ui, sans-serif", overflowX: "hidden" }}>
      {/* Animated background */}
      <div style={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: "-20%", left: "-10%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: "-20%", right: "-10%", width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)" }} />
        {darkParticles.map(p => (
          <div key={p.id} style={{ position: "absolute", left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, borderRadius: "50%", background: "rgba(6,182,212,0.3)", animation: `float ${p.speed}s ease-in-out infinite alternate` }} />
        ))}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Space+Grotesk:wght@300;400;500;600&display=swap');
        @keyframes float { from { transform: translateY(0px); } to { transform: translateY(-20px); } }
        @keyframes pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
        @keyframes fadeIn { from { opacity:0; transform: translateY(20px); } to { opacity:1; transform: translateY(0); } }
        @keyframes breathe-in { from { transform: scale(1); } to { transform: scale(1.5); } }
        @keyframes breathe-out { from { transform: scale(1.5); } to { transform: scale(1); } }
        .glass { background: rgba(255,255,255,0.04); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.08); }
        .glass-bright { background: rgba(6,182,212,0.08); backdrop-filter: blur(16px); border: 1px solid rgba(6,182,212,0.2); }
        .card-hover { transition: all 0.3s ease; cursor: pointer; }
        .card-hover:hover { transform: translateY(-6px); box-shadow: 0 20px 60px rgba(6,182,212,0.2); border-color: rgba(6,182,212,0.4) !important; }
        .btn-primary { background: linear-gradient(135deg, #06b6d4, #6366f1); border: none; color: white; padding: 12px 28px; border-radius: 50px; font-weight: 600; cursor: pointer; font-size: 15px; transition: all 0.3s; letter-spacing: 0.3px; }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(6,182,212,0.4); }
        .btn-outline { background: transparent; border: 1px solid rgba(6,182,212,0.5); color: #06b6d4; padding: 11px 26px; border-radius: 50px; font-weight: 600; cursor: pointer; font-size: 15px; transition: all 0.3s; }
        .btn-outline:hover { background: rgba(6,182,212,0.1); border-color: #06b6d4; transform: translateY(-2px); }
        .nav-link { color: rgba(226,232,240,0.7); text-decoration: none; font-size: 14px; font-weight: 500; padding: 8px 16px; border-radius: 20px; transition: all 0.2s; cursor: pointer; background: none; border: none; }
        .nav-link:hover { color: #06b6d4; background: rgba(6,182,212,0.1); }
        .nav-link.active { color: #06b6d4; background: rgba(6,182,212,0.15); }
        .progress-bar { height: 4px; background: rgba(255,255,255,0.1); border-radius: 2px; }
        .progress-fill { height: 100%; background: linear-gradient(90deg, #06b6d4, #6366f1); border-radius: 2px; transition: width 0.4s ease; }
        .tag { display: inline-block; background: rgba(6,182,212,0.15); color: #67e8f9; border: 1px solid rgba(6,182,212,0.2); padding: 3px 10px; border-radius: 20px; font-size: 12px; margin: 2px; }
        .section-title { font-size: clamp(28px, 4vw, 42px); font-weight: 800; background: linear-gradient(135deg, #e2e8f0, #06b6d4, #a5b4fc); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        input[type=text], input[type=email], textarea { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: #e2e8f0; padding: 12px 16px; border-radius: 12px; font-size: 15px; width: 100%; box-sizing: border-box; outline: none; transition: border-color 0.2s; font-family: inherit; }
        input[type=text]:focus, input[type=email]:focus, textarea:focus { border-color: rgba(6,182,212,0.5); }
        .breath-circle { width: 160px; height: 160px; border-radius: 50%; background: radial-gradient(circle, rgba(6,182,212,0.3), rgba(99,102,241,0.2)); border: 2px solid rgba(6,182,212,0.4); display: flex; align-items: center; justify-content: center; margin: 0 auto; font-size: 14px; font-weight: 600; color: #67e8f9; }
        .breath-inhale { animation: breathe-in 4s ease-in-out forwards; }
        .breath-hold { transform: scale(1.5); }
        .breath-exhale { animation: breathe-out 4s ease-in-out forwards; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #020817; } ::-webkit-scrollbar-thumb { background: rgba(6,182,212,0.4); border-radius: 3px; }
      `}</style>

      {/* Navbar */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, borderBottom: "1px solid rgba(255,255,255,0.06)" }} className="glass">
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => setPage("home")}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, #06b6d4, #6366f1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🧭</div>
            <span style={{ fontWeight: 800, fontSize: 20, background: "linear-gradient(135deg, #06b6d4, #a5b4fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Career Compass</span>
          </div>
          <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
            {navItems.map(n => (
              <button key={n.id} className={`nav-link ${page === n.id ? "active" : ""}`} onClick={() => setPage(n.id)}>{n.label}</button>
            ))}
          </div>
        </div>
      </nav>

      {/* Toast */}
      {toast && (
        <div style={{ position: "fixed", top: 80, right: 24, zIndex: 1000, background: toast.type === "success" ? "linear-gradient(135deg,#06b6d4,#6366f1)" : "#ef4444", color: "white", padding: "14px 22px", borderRadius: 12, fontWeight: 600, fontSize: 14, boxShadow: "0 10px 40px rgba(0,0,0,0.4)", animation: "fadeIn 0.3s ease" }}>
          {toast.msg}
        </div>
      )}

      <div style={{ position: "relative", zIndex: 1 }}>
        {page === "home" && <HomePage setPage={setPage} />}
        {page === "careers" && <CareersPage careers={filteredCareers} searchQuery={searchQuery} setSearchQuery={setSearchQuery} setSelectedCareer={setSelectedCareer} savedCareers={savedCareers} handleSaveCareer={handleSaveCareer} showToast={showToast} />}
        {page === "quiz" && <QuizPage quizStep={quizStep} setQuizStep={setQuizStep} quizAnswers={quizAnswers} setQuizAnswers={setQuizAnswers} quizResult={quizResult} setQuizResult={setQuizResult} handleQuizSubmit={handleQuizSubmit} setPage={setPage} />}
        {page === "stress" && <StressPage breathPhase={breathPhase} breathCount={breathCount} startBreathing={startBreathing} meditTimer={meditTimer} meditRunning={meditRunning} setMeditRunning={setMeditRunning} setMeditTimer={setMeditTimer} affirmIdx={affirmIdx} setAffirmIdx={setAffirmIdx} />}
        {page === "dashboard" && <DashboardPage savedCareers={savedCareers} quizResult={quizResult} setPage={setPage} />}
      </div>

      {selectedCareer && (
        <CareerModal career={selectedCareer} onClose={() => setSelectedCareer(null)} savedCareers={savedCareers} handleSaveCareer={handleSaveCareer} />
      )}

      <Footer setPage={setPage} />
    </div>
  );
}

function HomePage({ setPage }) {
  return (
    <div>
      {/* Hero */}
      <section style={{ minHeight: "92vh", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "80px 24px" }}>
        <div style={{ maxWidth: 800, animation: "fadeIn 0.8s ease" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(6,182,212,0.1)", border: "1px solid rgba(6,182,212,0.2)", padding: "6px 16px", borderRadius: 20, fontSize: 13, color: "#67e8f9", marginBottom: 32 }}>
            ✨ AI-Powered Career Guidance for 10th Class Students
          </div>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 800, lineHeight: 1.1, marginBottom: 24 }}>
            <span style={{ background: "linear-gradient(135deg, #e2e8f0 30%, #06b6d4 60%, #a5b4fc 90%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Decide Your Future<br />After 10th Class
            </span>
          </h1>
          <p style={{ fontSize: 18, color: "rgba(226,232,240,0.65)", maxWidth: 580, margin: "0 auto 48px", lineHeight: 1.7 }}>
            Discover your perfect career path with AI-powered guidance, stress relief tools, and expert resources — all built for students like you.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-primary" onClick={() => setPage("careers")} style={{ fontSize: 16 }}>🔭 Explore Careers</button>
            <button className="btn-outline" onClick={() => setPage("quiz")} style={{ fontSize: 16 }}>🧠 Start Career Quiz</button>
            <button className="btn-outline" onClick={() => setPage("stress")} style={{ fontSize: 16, borderColor: "rgba(167,139,250,0.5)", color: "#a78bfa" }}>🧘 Stress Relief Zone</button>
          </div>
          <div style={{ display: "flex", gap: 40, justifyContent: "center", marginTop: 64, flexWrap: "wrap" }}>
            {[["12+", "Career Paths"], ["AI", "Quiz Engine"], ["100%", "Free"], ["10th", "Students"]].map(([val, label]) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: "#06b6d4" }}>{val}</div>
                <div style={{ fontSize: 13, color: "rgba(226,232,240,0.5)", marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature highlights */}
      <section style={{ padding: "80px 24px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <h2 className="section-title">Everything You Need</h2>
          <p style={{ color: "rgba(226,232,240,0.55)", marginTop: 12, fontSize: 16 }}>One platform for career clarity and mental wellness</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
          {[
            { icon: "🎯", title: "AI Career Quiz", desc: "Answer 7 questions and get a personalized career recommendation powered by smart analysis." },
            { icon: "🗺️", title: "Career Roadmaps", desc: "Explore 12+ career paths with detailed streams, exams, colleges, and salary ranges." },
            { icon: "🧘", title: "Stress Relief Zone", desc: "Breathing exercises, meditation timer, and positive affirmations to calm exam anxiety." },
            { icon: "📊", title: "Personal Dashboard", desc: "Track your quiz results, saved careers, and wellness progress all in one place." },
          ].map(f => (
            <div key={f.title} className="glass card-hover" style={{ borderRadius: 20, padding: 32 }}>
              <div style={{ fontSize: 40, marginBottom: 16 }}>{f.icon}</div>
              <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 10, color: "#e2e8f0" }}>{f.title}</h3>
              <p style={{ color: "rgba(226,232,240,0.55)", fontSize: 14, lineHeight: 1.7 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function CareersPage({ careers, searchQuery, setSearchQuery, setSelectedCareer, savedCareers, handleSaveCareer }) {
  return (
    <section style={{ padding: "60px 24px", maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <h2 className="section-title">Explore Career Paths</h2>
        <p style={{ color: "rgba(226,232,240,0.55)", marginTop: 12, fontSize: 16 }}>Find the perfect career that matches your passion and strengths</p>
      </div>
      <div style={{ maxWidth: 500, margin: "0 auto 48px" }}>
        <input type="text" placeholder="🔍 Search careers, streams, or skills..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
        {careers.map(career => (
          <div key={career.id} className="glass card-hover" style={{ borderRadius: 20, padding: 28, position: "relative", borderColor: `rgba(${hexToRgb(career.color)},0.2)` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
              <div style={{ fontSize: 40 }}>{career.icon}</div>
              <button onClick={() => handleSaveCareer(career)} style={{ background: savedCareers.find(c => c.id === career.id) ? "rgba(6,182,212,0.2)" : "transparent", border: "1px solid rgba(255,255,255,0.1)", color: savedCareers.find(c => c.id === career.id) ? "#06b6d4" : "rgba(226,232,240,0.4)", padding: "6px 10px", borderRadius: 10, cursor: "pointer", fontSize: 16, transition: "all 0.2s" }}>
                {savedCareers.find(c => c.id === career.id) ? "♥" : "♡"}
              </button>
            </div>
            <h3 style={{ fontWeight: 700, fontSize: 20, marginBottom: 8, color: career.color }}>{career.title}</h3>
            <div style={{ fontSize: 12, color: "rgba(226,232,240,0.5)", marginBottom: 10 }}>📚 {career.stream}</div>
            <p style={{ color: "rgba(226,232,240,0.65)", fontSize: 14, lineHeight: 1.6, marginBottom: 16 }}>{career.desc}</p>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 12, color: "rgba(226,232,240,0.4)", marginBottom: 6 }}>Salary Range</div>
              <div style={{ fontWeight: 700, color: "#10b981", fontSize: 16 }}>{career.salary}</div>
            </div>
            <div style={{ marginBottom: 20 }}>
              {career.subjects.map(s => <span key={s} className="tag">{s}</span>)}
            </div>
            <button className="btn-primary" style={{ width: "100%", borderRadius: 12 }} onClick={() => setSelectedCareer(career)}>
              Learn More →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

function CareerModal({ career, onClose, savedCareers, handleSaveCareer }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(2,8,23,0.92)", zIndex: 500, overflow: "auto", display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "40px 20px" }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="glass" style={{ maxWidth: 760, width: "100%", borderRadius: 28, padding: "40px", animation: "fadeIn 0.3s ease", borderColor: `rgba(${hexToRgb(career.color)},0.3)` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 48 }}>{career.icon}</span>
            <div>
              <h2 style={{ fontWeight: 800, fontSize: 28, color: career.color, margin: 0 }}>{career.title}</h2>
              <div style={{ color: "rgba(226,232,240,0.5)", fontSize: 14, marginTop: 4 }}>📚 {career.stream}</div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#e2e8f0", width: 40, height: 40, borderRadius: "50%", cursor: "pointer", fontSize: 18 }}>✕</button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 32 }}>
          {[
            { label: "💰 Salary Range", value: career.salary },
            { label: "📊 Demand", value: "Very High" },
            { label: "🎓 Min. Education", value: "After 10th" },
          ].map(item => (
            <div key={item.label} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 14, padding: "16px 20px", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div style={{ fontSize: 12, color: "rgba(226,232,240,0.45)", marginBottom: 6 }}>{item.label}</div>
              <div style={{ fontWeight: 700, color: "#e2e8f0" }}>{item.value}</div>
            </div>
          ))}
        </div>

        <Section title="About This Career" color={career.color}><p style={{ color: "rgba(226,232,240,0.7)", lineHeight: 1.8 }}>{career.desc} {career.scope}</p></Section>
        <Section title="Career Opportunities" color={career.color}><div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{career.opportunities.map(o => <span key={o} className="tag" style={{ background: `rgba(${hexToRgb(career.color)},0.1)`, color: career.color, borderColor: `rgba(${hexToRgb(career.color)},0.3)` }}>{o}</span>)}</div></Section>
        <Section title="Required Skills" color={career.color}><div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{career.skills.map(s => <span key={s} className="tag">{s}</span>)}</div></Section>
        <Section title="Entrance Exams" color={career.color}><div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{career.exams.map(e => <span key={e} style={{ background: "rgba(99,102,241,0.15)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.25)", padding: "4px 12px", borderRadius: 20, fontSize: 13 }}>{e}</span>)}</div></Section>
        <Section title="Top Colleges" color={career.color}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 10 }}>
            {career.topColleges.map((col, i) => (
              <div key={col} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "10px 14px", fontSize: 13, color: "rgba(226,232,240,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
                {i + 1}. {col}
              </div>
            ))}
          </div>
        </Section>

        <div style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
          <button className="btn-primary" onClick={() => handleSaveCareer(career)}>
            {savedCareers.find(c => c.id === career.id) ? "♥ Saved" : "♡ Save Career"}
          </button>
          <button className="btn-outline" onClick={() => window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(career.title + " career after 10th India")}`, "_blank")}>
            ▶ Watch Resources
          </button>
          <button className="btn-outline" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

function Section({ title, color, children }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h3 style={{ fontWeight: 700, fontSize: 15, color: color || "#06b6d4", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.5px", fontSize: 13 }}>{title}</h3>
      {children}
    </div>
  );
}

function QuizPage({ quizStep, setQuizStep, quizAnswers, setQuizAnswers, quizResult, setQuizResult, handleQuizSubmit, setPage }) {
  if (quizResult) {
    return (
      <section style={{ padding: "60px 24px", maxWidth: 700, margin: "0 auto" }}>
        <div className="glass" style={{ borderRadius: 28, padding: 48, textAlign: "center", borderColor: `rgba(${hexToRgb(quizResult.color)},0.3)`, animation: "fadeIn 0.5s ease" }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>{quizResult.icon}</div>
          <div style={{ background: "rgba(6,182,212,0.1)", border: "1px solid rgba(6,182,212,0.2)", color: "#67e8f9", padding: "6px 16px", borderRadius: 20, fontSize: 13, display: "inline-block", marginBottom: 20 }}>✅ Your Result is Ready!</div>
          <h2 style={{ fontWeight: 800, fontSize: 32, color: quizResult.color, marginBottom: 12 }}>{quizResult.title}</h2>
          <div style={{ fontSize: 14, color: "rgba(226,232,240,0.5)", marginBottom: 16 }}>📚 Recommended Stream: <strong style={{ color: "#e2e8f0" }}>{quizResult.stream}</strong></div>
          <p style={{ color: "rgba(226,232,240,0.7)", lineHeight: 1.8, marginBottom: 32, fontSize: 16 }}>
            Based on your interests, personality, and strengths, <strong style={{ color: quizResult.color }}>{quizResult.title}</strong> is your best career fit! {quizResult.scope}
          </p>
          <div style={{ textAlign: "left", marginBottom: 32 }}>
            <div style={{ fontWeight: 700, color: "#06b6d4", marginBottom: 12, fontSize: 14 }}>SKILLS TO DEVELOP:</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {quizResult.skills.map(s => <span key={s} className="tag">{s}</span>)}
            </div>
          </div>
          <div style={{ textAlign: "left", marginBottom: 32 }}>
            <div style={{ fontWeight: 700, color: "#6366f1", marginBottom: 12, fontSize: 14 }}>KEY EXAMS TO TARGET:</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {quizResult.exams.map(e => <span key={e} style={{ background: "rgba(99,102,241,0.15)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.25)", padding: "4px 12px", borderRadius: 20, fontSize: 13 }}>{e}</span>)}
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-primary" onClick={() => setPage("careers")}>Explore Careers</button>
            <button className="btn-outline" onClick={() => { setQuizResult(null); setQuizStep(0); }}>Retake Quiz</button>
          </div>
        </div>
      </section>
    );
  }

  const q = QUIZ_QUESTIONS[quizStep];
  const progress = ((quizStep) / QUIZ_QUESTIONS.length) * 100;
  const isLast = quizStep === QUIZ_QUESTIONS.length - 1;

  return (
    <section style={{ padding: "60px 24px", maxWidth: 700, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <h2 className="section-title">AI Career Quiz</h2>
        <p style={{ color: "rgba(226,232,240,0.55)", marginTop: 12 }}>Answer 7 questions to discover your ideal career path</p>
      </div>
      <div className="progress-bar" style={{ marginBottom: 8 }}>
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 40, fontSize: 13, color: "rgba(226,232,240,0.4)" }}>
        <span>Question {quizStep + 1} of {QUIZ_QUESTIONS.length}</span>
        <span>{Math.round(progress)}% complete</span>
      </div>
      <div className="glass" style={{ borderRadius: 24, padding: 40, animation: "fadeIn 0.4s ease" }}>
        <h3 style={{ fontWeight: 700, fontSize: 22, marginBottom: 32, color: "#e2e8f0", lineHeight: 1.4 }}>{q.q}</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {q.options.map(opt => (
            <button key={opt} onClick={() => setQuizAnswers(prev => ({ ...prev, [q.key]: opt }))} style={{ textAlign: "left", padding: "16px 20px", borderRadius: 14, cursor: "pointer", transition: "all 0.2s", fontSize: 15, fontFamily: "inherit", background: quizAnswers[q.key] === opt ? "linear-gradient(135deg, rgba(6,182,212,0.2), rgba(99,102,241,0.2))" : "rgba(255,255,255,0.03)", border: quizAnswers[q.key] === opt ? "1px solid rgba(6,182,212,0.5)" : "1px solid rgba(255,255,255,0.07)", color: quizAnswers[q.key] === opt ? "#67e8f9" : "rgba(226,232,240,0.7)", fontWeight: quizAnswers[q.key] === opt ? 600 : 400 }}>
              {quizAnswers[q.key] === opt ? "✅ " : "○ "}{opt}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 36, justifyContent: "space-between" }}>
          <button className="btn-outline" disabled={quizStep === 0} onClick={() => setQuizStep(s => s - 1)} style={{ opacity: quizStep === 0 ? 0.4 : 1 }}>← Previous</button>
          {isLast ? (
            <button className="btn-primary" disabled={!quizAnswers[q.key]} onClick={handleQuizSubmit} style={{ opacity: quizAnswers[q.key] ? 1 : 0.5 }}>🎯 Get My Result</button>
          ) : (
            <button className="btn-primary" disabled={!quizAnswers[q.key]} onClick={() => setQuizStep(s => s + 1)} style={{ opacity: quizAnswers[q.key] ? 1 : 0.5 }}>Next →</button>
          )}
        </div>
      </div>
    </section>
  );
}

function StressPage({ breathPhase, breathCount, startBreathing, meditTimer, meditRunning, setMeditRunning, setMeditTimer, affirmIdx, setAffirmIdx }) {
  const fmtTime = t => `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;

  return (
    <section style={{ padding: "60px 24px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 60 }}>
        <h2 className="section-title">Stress Relief Zone</h2>
        <p style={{ color: "rgba(226,232,240,0.55)", marginTop: 12, fontSize: 16 }}>Your safe space for calm, focus, and positivity</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
        {/* Breathing */}
        <div className="glass" style={{ borderRadius: 24, padding: 36, textAlign: "center" }}>
          <h3 style={{ fontWeight: 700, fontSize: 20, color: "#06b6d4", marginBottom: 8 }}>🌬️ Breathing Exercise</h3>
          <p style={{ color: "rgba(226,232,240,0.55)", fontSize: 14, marginBottom: 28 }}>4-4-4 box breathing to calm anxiety</p>
          <div className={`breath-circle ${breathPhase === "inhale" ? "breath-inhale" : breathPhase === "hold" ? "breath-hold" : breathPhase === "exhale" ? "breath-exhale" : ""}`}>
            {breathPhase === "idle" ? "Ready" : breathPhase === "inhale" ? "Inhale..." : breathPhase === "hold" ? "Hold..." : "Exhale..."}
          </div>
          {breathCount > 0 && <p style={{ color: "#67e8f9", fontSize: 14, marginTop: 12 }}>Cycle: {breathCount}/3</p>}
          <button className="btn-primary" style={{ marginTop: 24, width: "100%" }} onClick={startBreathing} disabled={breathPhase !== "idle"}>
            {breathPhase === "idle" ? "Start Breathing" : "In Progress..."}
          </button>
        </div>

        {/* Meditation */}
        <div className="glass" style={{ borderRadius: 24, padding: 36, textAlign: "center" }}>
          <h3 style={{ fontWeight: 700, fontSize: 20, color: "#a78bfa", marginBottom: 8 }}>🧘 Meditation Timer</h3>
          <p style={{ color: "rgba(226,232,240,0.55)", fontSize: 14, marginBottom: 28 }}>Track your mindfulness sessions</p>
          <div style={{ fontSize: 56, fontWeight: 800, color: "#a78bfa", fontVariantNumeric: "tabular-nums", letterSpacing: 2 }}>{fmtTime(meditTimer)}</div>
          <p style={{ color: "rgba(226,232,240,0.4)", fontSize: 13, marginBottom: 24 }}>{meditRunning ? "🟢 Session Active" : "⚪ Session Paused"}</p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
            <button className="btn-primary" onClick={() => setMeditRunning(!meditRunning)} style={{ flex: 1 }}>
              {meditRunning ? "⏸ Pause" : "▶ Start"}
            </button>
            <button className="btn-outline" onClick={() => { setMeditTimer(0); setMeditRunning(false); }}>Reset</button>
          </div>
        </div>

        {/* Affirmations */}
        <div className="glass" style={{ borderRadius: 24, padding: 36, textAlign: "center" }}>
          <h3 style={{ fontWeight: 700, fontSize: 20, color: "#10b981", marginBottom: 8 }}>✨ Daily Affirmation</h3>
          <p style={{ color: "rgba(226,232,240,0.55)", fontSize: 14, marginBottom: 28 }}>Boost your confidence and focus</p>
          <div style={{ background: "linear-gradient(135deg, rgba(16,185,129,0.1), rgba(6,182,212,0.1))", border: "1px solid rgba(16,185,129,0.2)", borderRadius: 16, padding: "24px 20px", marginBottom: 24, minHeight: 100, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <p style={{ fontWeight: 600, fontSize: 17, color: "#e2e8f0", lineHeight: 1.6, margin: 0 }}>{AFFIRMATIONS[affirmIdx]}</p>
          </div>
          <button className="btn-primary" style={{ width: "100%" }} onClick={() => setAffirmIdx(i => (i + 1) % AFFIRMATIONS.length)}>
            Next Affirmation →
          </button>
        </div>

        {/* Tips */}
        <div className="glass" style={{ borderRadius: 24, padding: 36 }}>
          <h3 style={{ fontWeight: 700, fontSize: 20, color: "#f59e0b", marginBottom: 8 }}>📚 Study Productivity Tips</h3>
          <p style={{ color: "rgba(226,232,240,0.55)", fontSize: 14, marginBottom: 20 }}>Science-backed techniques</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              ["⏰ Pomodoro", "25 min study + 5 min break cycles"],
              ["🌙 Sleep", "8 hours is non-negotiable for memory"],
              ["💧 Hydrate", "Drink water every 30 minutes"],
              ["📵 No Phones", "Keep phone away during study blocks"],
              ["🎵 Music", "Instrumental music aids focus"],
            ].map(([t, d]) => (
              <div key={t} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span style={{ fontWeight: 700, color: "#f59e0b", minWidth: 90, fontSize: 13 }}>{t}</span>
                <span style={{ color: "rgba(226,232,240,0.6)", fontSize: 13, lineHeight: 1.5 }}>{d}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Mini workout */}
        <div className="glass" style={{ borderRadius: 24, padding: 36 }}>
          <h3 style={{ fontWeight: 700, fontSize: 20, color: "#ef4444", marginBottom: 8 }}>💪 Mini Workout</h3>
          <p style={{ color: "rgba(226,232,240,0.55)", fontSize: 14, marginBottom: 20 }}>5-minute energy booster between study sessions</p>
          {[
            ["Jumping Jacks", "1 min", "60 sec"],
            ["Desk Push-ups", "30 reps", "45 sec"],
            ["Neck Rolls", "10 each side", "30 sec"],
            ["Deep Squats", "15 reps", "45 sec"],
            ["Shake it out", "30 sec", "30 sec"],
          ].map(([ex, reps, time]) => (
            <div key={ex} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
              <span style={{ color: "rgba(226,232,240,0.8)", fontSize: 14 }}>🔥 {ex}</span>
              <div style={{ textAlign: "right" }}>
                <span style={{ color: "#ef4444", fontSize: 12, fontWeight: 600 }}>{reps}</span>
                <span style={{ color: "rgba(226,232,240,0.4)", fontSize: 11, marginLeft: 8 }}>{time}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Motivational */}
        <div className="glass" style={{ borderRadius: 24, padding: 36, background: "linear-gradient(135deg, rgba(99,102,241,0.1), rgba(6,182,212,0.08))" }}>
          <h3 style={{ fontWeight: 700, fontSize: 20, color: "#a5b4fc", marginBottom: 8 }}>🌟 Motivational Corner</h3>
          <p style={{ color: "rgba(226,232,240,0.55)", fontSize: 14, marginBottom: 24 }}>Famous words to keep you going</p>
          {[
            { quote: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
            { quote: "Success is not the key to happiness. Happiness is the key to success.", author: "Albert Schweitzer" },
            { quote: "Education is the most powerful weapon which you can use to change the world.", author: "Nelson Mandela" },
          ].map(q => (
            <div key={q.author} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, padding: "14px 16px", marginBottom: 12 }}>
              <p style={{ color: "rgba(226,232,240,0.8)", fontSize: 13, lineHeight: 1.6, fontStyle: "italic", margin: "0 0 6px" }}>"{q.quote}"</p>
              <p style={{ color: "#a5b4fc", fontSize: 12, margin: 0 }}>— {q.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DashboardPage({ savedCareers, quizResult, setPage }) {
  return (
    <section style={{ padding: "60px 24px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <h2 className="section-title">Your Dashboard</h2>
        <p style={{ color: "rgba(226,232,240,0.55)", marginTop: 12 }}>Track your career journey progress</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20, marginBottom: 40 }}>
        {[
          { label: "Saved Careers", value: savedCareers.length, icon: "♥", color: "#ef4444" },
          { label: "Quiz Status", value: quizResult ? "Complete" : "Pending", icon: "🧠", color: "#06b6d4" },
          { label: "Career Match", value: quizResult ? quizResult.title : "Take Quiz", icon: "🎯", color: "#10b981" },
          { label: "Paths Explored", value: "12", icon: "🗺️", color: "#f59e0b" },
        ].map(item => (
          <div key={item.label} className="glass" style={{ borderRadius: 20, padding: 28, textAlign: "center" }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>{item.icon}</div>
            <div style={{ fontWeight: 800, fontSize: 24, color: item.color }}>{item.value}</div>
            <div style={{ color: "rgba(226,232,240,0.45)", fontSize: 13, marginTop: 4 }}>{item.label}</div>
          </div>
        ))}
      </div>

      {savedCareers.length > 0 && (
        <div className="glass" style={{ borderRadius: 24, padding: 32, marginBottom: 24 }}>
          <h3 style={{ fontWeight: 700, fontSize: 18, color: "#06b6d4", marginBottom: 20 }}>💾 Saved Careers</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
            {savedCareers.map(career => (
              <div key={career.id} style={{ background: "rgba(255,255,255,0.04)", border: `1px solid rgba(${hexToRgb(career.color)},0.2)`, borderRadius: 14, padding: "16px 20px", display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 28 }}>{career.icon}</span>
                <div>
                  <div style={{ fontWeight: 600, color: career.color, fontSize: 15 }}>{career.title}</div>
                  <div style={{ fontSize: 12, color: "rgba(226,232,240,0.4)" }}>{career.salary}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {quizResult ? (
        <div className="glass" style={{ borderRadius: 24, padding: 32 }}>
          <h3 style={{ fontWeight: 700, fontSize: 18, color: "#10b981", marginBottom: 16 }}>🎯 Your Career Match</h3>
          <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
            <span style={{ fontSize: 48 }}>{quizResult.icon}</span>
            <div>
              <div style={{ fontWeight: 800, fontSize: 22, color: quizResult.color }}>{quizResult.title}</div>
              <div style={{ color: "rgba(226,232,240,0.55)", marginTop: 4 }}>📚 {quizResult.stream}</div>
              <div style={{ color: "#10b981", fontWeight: 600, marginTop: 4 }}>💰 {quizResult.salary}</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="glass" style={{ borderRadius: 24, padding: 40, textAlign: "center" }}>
          <p style={{ color: "rgba(226,232,240,0.5)", marginBottom: 20, fontSize: 16 }}>Take the AI Career Quiz to get your personalized match</p>
          <button className="btn-primary" onClick={() => setPage("quiz")}>🧠 Start Quiz Now</button>
        </div>
      )}
    </section>
  );
}

function Footer({ setPage }) {
  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "48px 24px 32px", marginTop: 80 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, marginBottom: 48 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, #06b6d4, #6366f1)", display: "flex", alignItems: "center", justifyContent: "center" }}>🧭</div>
              <span style={{ fontWeight: 800, fontSize: 18, background: "linear-gradient(135deg, #06b6d4, #a5b4fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Career Compass</span>
            </div>
            <p style={{ color: "rgba(226,232,240,0.45)", fontSize: 14, lineHeight: 1.7 }}>AI-powered career guidance for students after 10th class. Find your path, reduce stress, build your future.</p>
          </div>
          <div>
            <h4 style={{ fontWeight: 700, color: "#e2e8f0", marginBottom: 16, fontSize: 15 }}>Quick Links</h4>
            {["home", "careers", "quiz", "stress", "dashboard"].map(p => (
              <button key={p} onClick={() => setPage(p)} style={{ display: "block", background: "none", border: "none", color: "rgba(226,232,240,0.5)", fontSize: 14, padding: "5px 0", cursor: "pointer", textTransform: "capitalize", fontFamily: "inherit" }}>{p === "stress" ? "Stress Relief" : p === "quiz" ? "Career Quiz" : p.charAt(0).toUpperCase() + p.slice(1)}</button>
            ))}
          </div>
          <div>
            <h4 style={{ fontWeight: 700, color: "#e2e8f0", marginBottom: 16, fontSize: 15 }}>Resources</h4>
            {["JEE Preparation", "NEET Guidance", "UPSC Roadmap", "Scholarship Finder", "Study Planner"].map(r => (
              <div key={r} style={{ color: "rgba(226,232,240,0.5)", fontSize: 14, padding: "5px 0" }}>{r}</div>
            ))}
          </div>
          <div>
            <h4 style={{ fontWeight: 700, color: "#e2e8f0", marginBottom: 16, fontSize: 15 }}>Contact</h4>
            <p style={{ color: "rgba(226,232,240,0.45)", fontSize: 14, lineHeight: 1.7 }}>Questions or feedback? We'd love to hear from you.</p>
            <div style={{ marginTop: 16 }}>
              <input type="email" placeholder="your@email.com" style={{ marginBottom: 10 }} />
              <button className="btn-primary" style={{ width: "100%", borderRadius: 10 }}>Send Message</button>
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ color: "rgba(226,232,240,0.35)", fontSize: 13 }}>© 2025 Career Compass. All rights reserved.</p>
          <p style={{ color: "rgba(226,232,240,0.35)", fontSize: 13 }}>Built with ❤️ for 10th class students across India</p>
        </div>
      </div>
    </footer>
  );
}

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}
