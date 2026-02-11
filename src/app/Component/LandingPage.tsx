'use client';

import { useState, useEffect, useRef } from 'react';

// Define proper types
interface VisibilityState {
  [key: string]: boolean;
}

interface SectionRefs {
  [key: string]: HTMLDivElement | null;
}

interface Stat {
  year?: string;
  current?: string;
  attacks?: string;
  loss?: string;
  label: string;
}

interface LiteracyGap {
  percentage: string;
  issue: string;
}

export default function LandingPage() {
  const [scrollY, setScrollY] = useState<number>(0);
  const [showPreview, setShowPreview] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<VisibilityState>({});
  const [counters, setCounters] = useState({ attacks2022: 0, attacks2024: 0, loss: 0 });
  
  const sectionRefs = useRef<SectionRefs>({});

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

//   Intersection Observer untuk fade in animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  // Counter animation untuk statistik
  useEffect(() => {
    if (isVisible['stats-section']) {
      const duration = 500;
      const steps = 8;
      const increment2022 = 370 / steps;
      const increment2024 = 609 / steps;
      const incrementLoss = 476 / steps;
      
      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        setCounters({
          attacks2022: Math.min(Math.round(increment2022 * currentStep), 370),
          attacks2024: Math.min(Math.round(increment2024 * currentStep), 609),
          loss: Math.min(Math.round(incrementLoss * currentStep), 476)
        });
        
        if (currentStep >= steps) clearInterval(timer);
      }, duration / steps);
      
      return () => clearInterval(timer);
    }
  }, [isVisible]);

  // Statistik cybercrime dari dokumen
  const stats: Stat[] = [
    { year: '2022', attacks: `${counters.attacks2022} juta`, label: 'Serangan Siber' },
    { year: '2024', attacks: `${counters.attacks2024} juta`, label: 'Serangan Siber' },
    { current: 'Q1 2025', loss: `Rp${counters.loss} M`, label: 'Kerugian Finansial' }
  ];

  const literacyGaps: LiteracyGap[] = [
    { percentage: '67.9%', issue: 'Tidak pernah mengganti kata sandi secara berkala' },
    { percentage: '59%', issue: 'Tidak memeriksa keamanan aplikasi' },
    { percentage: '22.4%', issue: 'Tidak membaca kebijakan perlindungan data' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50 relative overflow-hidden" style={{ fontFamily: 'Geist, -apple-system, BlinkMacSystemFont, sans-serif' }}>
      {/* Animated gradient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 via-transparent to-indigo-400/10 animate-gradient-shift"></div>
      </div>
      
      {/* CSS untuk animasi */}
      <style jsx>{`
        @keyframes gradient-shift {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(5%, -5%) scale(1.05); }
          50% { transform: translate(-5%, 5%) scale(1); }
          75% { transform: translate(5%, 5%) scale(1.05); }
        }
        
        .animate-gradient-shift {
          animation: gradient-shift 15s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        @keyframes float-delay {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-float-delay {
          animation: float-delay 3s ease-in-out infinite;
          animation-delay: 0.5s;
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        
        .hover-bounce:hover {
          animation: bounce-subtle 0.5s ease-in-out;
        }
      `}</style>
      
      {/* Header/Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-purple-200/50 shadow-sm">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center font-bold text-white text-lg shadow-lg">
              CL
            </div>
            <span className="text-gray-900 font-semibold text-xl">CyberLiterature</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#home" className="text-gray-700 hover:text-purple-600 transition-colors">Beranda</a>
            <a href="#about" className="text-gray-700 hover:text-purple-600 transition-colors">Tentang</a>
            <a href="#learn" className="text-gray-700 hover:text-purple-600 transition-colors">Mulai Belajar</a>
          </div>
        </nav>
      </header>

      {/* Hero Section - Home/Landing */}
      <section id="home" className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0" style={{
            backgroundImage: `repeating-linear-gradient(0deg, #8b5cf6 0px, #8b5cf6 1px, transparent 1px, transparent 40px),
                              repeating-linear-gradient(90deg, #8b5cf6 0px, #8b5cf6 1px, transparent 1px, transparent 40px)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        <div className="container mx-auto max-w-6xl relative">
          {/* Alert Banner with animation */}
          <div 
            ref={(el) => {
              if (el) sectionRefs.current['alert'] = el;
            }}
            id="alert"
            className={`mb-8 bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg inline-block ${isVisible['alert'] ? 'fade-in-up' : 'opacity-0'}`}
          >
            <p className="text-red-700 text-sm font-medium">
              <span className="font-bold"> Urgensi:</span> 609 Juta Serangan Siber di Indonesia (2024)
            </p>
          </div>

          {/* Headline with animation */}
          <div 
            ref={(el) => {
              if (el) sectionRefs.current['headline'] = el;
            }}
            id="headline"
            className={`mb-12 ${isVisible['headline'] ? 'fade-in-up' : 'opacity-0'}`}
            style={{ animationDelay: '0.2s' }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Indonesia Menghadapi<br />
              <span className="bg-gradient-to-r from-purple-600 to-indigo-600 text-transparent bg-clip-text">Krisis Literasi</span><br />
              Keamanan Digital
            </h1>
            <div className="w-24 h-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full"></div>
          </div>

          {/* Problem Statement */}
          <div 
            ref={(el) => {
              if (el) sectionRefs.current['problem'] = el;
            }}
            id="problem"
            className={`grid md:grid-cols-2 gap-8 mb-16 ${isVisible['problem'] ? 'fade-in-up' : 'opacity-0'}`}
            style={{ animationDelay: '0.3s' }}
          >
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Permasalahan Kritis</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                Dengan lebih dari <strong className="text-purple-700">215 juta pengguna internet</strong>, Indonesia mengalami peningkatan 
                drastis dalam kejahatan siber. Namun, kesadaran dan literasi keamanan digital masyarakat 
                masih sangat rendah.
              </p>
              
              {/* Literacy Gaps with floating animation */}
              <div className="space-y-3">
                {literacyGaps.map((gap, idx) => (
                  <div key={idx} className="bg-white border-l-4 border-purple-500 p-4 rounded-r-lg shadow-sm hover:shadow-md transition-all hover-bounce animate-float-delay">
                    <div className="flex items-start gap-4">
                      <span className="text-3xl font-bold text-purple-600 min-w-[80px]">{gap.percentage}</span>
                      <p className="text-sm text-gray-700 pt-1 leading-relaxed">{gap.issue}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Dampak Nyata</h2>
              <div 
                ref={(el) => {
                  if (el) sectionRefs.current['stats-section'] = el;
                }}
                id="stats-section"
                className="bg-gradient-to-br from-purple-900 to-indigo-900 text-white p-8 rounded-2xl shadow-xl space-y-6 animate-float"
              >
                {stats.map((stat, idx) => (
                  <div key={idx} className="border-b border-purple-700/50 last:border-0 pb-6 last:pb-0">
                    <div className="text-xs text-purple-300 mb-1 font-medium uppercase tracking-wider">
                      {stat.year || stat.current}
                    </div>
                    <div className="text-4xl font-bold mb-1 transition-all duration-300">
                      {stat.attacks || stat.loss}
                    </div>
                    <div className="text-sm text-purple-200">{stat.label}</div>
                  </div>
                ))}
                <div className="pt-4">
                  <p className="text-sm text-purple-300 italic">
                    Sumber: Badan Siber dan Sandi Negara (BSSN)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Solution Introduction with animation */}
          <div 
            ref={(el) => {
              if (el) sectionRefs.current['solution'] = el;
            }}
            id="solution"
            className={`bg-gradient-to-br from-purple-600 to-indigo-600 text-white p-10 rounded-2xl mb-12 shadow-xl ${isVisible['solution'] ? 'fade-in-up' : 'opacity-0'}`}
            style={{ animationDelay: '0.4s' }}
          >
            <h2 className="text-3xl font-bold mb-4">Solusi: Pendekatan Experiential Learning</h2>
            <p className="text-lg leading-relaxed mb-6 text-purple-50">
              <strong>CyberLiterature</strong> adalah platform edukasi cybercrime berbasis web yang mengintegrasikan 
              <strong> video edukatif</strong> dan <strong>simulasi interaktif</strong> dalam bentuk game sederhana. 
              Belajar dari pengalaman nyata, bukan sekadar teori.
            </p>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="bg-white/10 backdrop-blur-sm p-5 rounded-xl hover:bg-white/20 transition-all animate-float hover-bounce cursor-pointer">
                <div className="text-3xl mb-3">📹</div>
                <div className="font-bold mb-2">Video Edukatif</div>
                <div className="text-purple-100 text-sm">Konten terstruktur berbasis level</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-5 rounded-xl hover:bg-white/20 transition-all animate-float-delay hover-bounce cursor-pointer">
                <div className="text-3xl mb-3">🎮</div>
                <div className="font-bold mb-2">Simulasi WebGL</div>
                <div className="text-purple-100 text-sm">Pengalaman interaktif cybercrime</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-5 rounded-xl hover:bg-white/20 transition-all animate-float hover-bounce cursor-pointer">
                <div className="text-3xl mb-3">🎯</div>
                <div className="font-bold mb-2">Untuk Awam</div>
                <div className="text-purple-100 text-sm">Mudah diakses, kontekstual</div>
              </div>
            </div>
          </div>

          {/* Game Preview Section */}
          <div 
            ref={(el) => {
              if (el) sectionRefs.current['preview'] = el;
            }}
            id="preview"
            className={`mb-12 ${isVisible['preview'] ? 'fade-in-up' : 'opacity-0'}`}
            style={{ animationDelay: '0.5s' }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Preview Simulasi Interaktif</h2>
              <button 
                onClick={() => setShowPreview(!showPreview)}
                className="text-purple-600 hover:text-purple-800 font-medium text-sm flex items-center gap-2 bg-purple-50 px-4 py-2 rounded-lg hover:bg-purple-100 transition-all hover-bounce"
              >
                {showPreview ? '✕ Tutup Preview' : '▶ Lihat Preview'}
              </button>
            </div>
            
            {showPreview && (
              <div className="bg-white p-6 rounded-2xl shadow-xl border border-purple-100 fade-in-up">
                <div className="aspect-video bg-gradient-to-br from-purple-100 to-indigo-100 rounded-xl flex items-center justify-center relative overflow-hidden">
                  {/* Simple game preview mockup */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-indigo-500/10"></div>
                  <div className="relative z-10 text-center text-gray-900 space-y-4 p-8">
                    <div className="text-6xl mb-4 animate-float">🎮</div>
                    <div className="text-2xl font-bold">Simulasi: Phishing Attack</div>
                    <div className="text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
                      Pengalaman interaktif mengidentifikasi email phishing, link berbahaya, 
                      dan teknik social engineering dalam lingkungan yang aman
                    </div>
                    <div className="flex gap-3 justify-center mt-6 flex-wrap">
                      <div className="bg-purple-600 text-white px-4 py-2 text-sm rounded-lg font-medium hover-bounce cursor-pointer">Level 1: Dasar</div>
                      <div className="bg-purple-200 text-purple-700 px-4 py-2 text-sm rounded-lg font-medium hover-bounce cursor-pointer">Level 2: Menengah</div>
                      <div className="bg-purple-200 text-purple-700 px-4 py-2 text-sm rounded-lg font-medium hover-bounce cursor-pointer">Level 3: Lanjut</div>
                    </div>
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <p className="text-purple-600 text-sm">
                    * Preview simulasi. Akses penuh tersedia setelah memulai pembelajaran
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* CTA Section with bounce animation */}
          <div 
            ref={(el) => {
              if (el) sectionRefs.current['cta'] = el;
            }}
            id="cta"
            className={`text-center ${isVisible['cta'] ? 'fade-in-up' : 'opacity-0'}`}
            style={{ animationDelay: '0.6s' }}
          >
            <a 
              href="#learn" 
              className="inline-block bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-12 py-5 text-lg font-bold hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover-bounce"
            >
              Mulai Belajar Sekarang →
            </a>
            <p className="mt-4 text-gray-600 text-sm">
              Gratis • Berbasis Web • Untuk Semua Kalangan
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white relative">
        <div className="container mx-auto max-w-6xl">
          <div 
            ref={(el) => {
              if (el) sectionRefs.current['about-title'] = el;
            }}
            id="about-title"
            className={`mb-12 ${isVisible['about-title'] ? 'fade-in-up' : 'opacity-0'}`}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Tentang Program</h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full"></div>
          </div>

          <div 
            ref={(el) => {
              if (el) sectionRefs.current['about-content'] = el;
            }}
            id="about-content"
            className={`grid md:grid-cols-2 gap-8 ${isVisible['about-content'] ? 'fade-in-up' : 'opacity-0'}`}
            style={{ animationDelay: '0.2s' }}
          >
            {/* Tujuan */}
            <div className="animate-float-delay">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Tujuan Program</h3>
              <div className="space-y-4 text-gray-700">
                <p className="leading-relaxed">
                  Platform <strong className="text-purple-700">CyberLiterature</strong> dikembangkan sebagai upaya konkret dalam 
                  meningkatkan literasi dan kesadaran keamanan digital masyarakat Indonesia, khususnya 
                  pengguna awam yang rentan terhadap ancaman cybercrime.
                </p>
                <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-r-xl hover:shadow-md transition-shadow hover-bounce">
                  <h4 className="font-bold text-gray-900 mb-3">Sasaran Utama:</h4>
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-start gap-3">
                      <span className="text-purple-600 mt-0.5 text-lg">•</span>
                      <span>Membantu masyarakat mengenali berbagai bentuk ancaman cybercrime</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-purple-600 mt-0.5 text-lg">•</span>
                      <span>Meningkatkan kemampuan perlindungan digital melalui experiential learning</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-purple-600 mt-0.5 text-lg">•</span>
                      <span>Menyediakan media edukasi yang mudah diakses dan interaktif</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-purple-600 mt-0.5 text-lg">•</span>
                      <span>Mendorong praktik keamanan digital yang baik dan berkelanjutan</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Konteks PKM */}
            <div className="animate-float">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Konteks PKM-Karsa Cipta</h3>
              <div className="space-y-4 text-gray-700">
                <p className="leading-relaxed">
                  Karya ini merupakan bagian dari <strong className="text-purple-700">Program Kreativitas Mahasiswa bidang Karsa Cipta (PKM-KC)</strong>, 
                  yang bertujuan menghasilkan karya inovatif berbasis IPTEK untuk menyelesaikan permasalahan riil di masyarakat.
                </p>
                
                <div className="bg-gradient-to-br from-purple-600 to-indigo-600 text-white p-6 rounded-xl hover:shadow-xl transition-shadow hover-bounce">
                  <h4 className="font-bold mb-3">Kebaharuan IPTEK</h4>
                  <p className="text-sm leading-relaxed mb-4 text-purple-50">
                    Platform ini mengintegrasikan tiga komponen teknologi:
                  </p>
                  <div className="space-y-3 text-sm">
                    <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg hover:bg-white/20 transition-colors">
                      <strong>1. Video Edukasi Interaktif</strong> - Konten terstruktur berbasis level
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg hover:bg-white/20 transition-colors">
                      <strong>2. Simulasi WebGL Game</strong> - Skenario cybercrime yang realistis
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg hover:bg-white/20 transition-colors">
                      <strong>3. Platform Web Edukatif</strong> - Ekosistem pembelajaran terpadu
                    </div>
                  </div>
                </div>

                <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100 hover:shadow-md transition-shadow">
                  <h4 className="font-bold text-gray-900 mb-2">Diferensiasi</h4>
                  <p className="text-sm leading-relaxed">
                    Berbeda dengan platform seperti <em>Cyber Crime Game</em> (fokus korporat) dan 
                    <em> CyberEd Interactives</em> (untuk profesional), CyberLiterature dirancang khusus 
                    untuk <strong className="text-purple-700">pengguna awam</strong> dengan pendekatan pembelajaran yang mudah diakses 
                    namun tetap efektif.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Tim Section */}
          <div 
            ref={(el) => {
              if (el) sectionRefs.current['team'] = el;
            }}
            id="team"
            className={`mt-16 ${isVisible['team'] ? 'fade-in-up' : 'opacity-0'}`}
            style={{ animationDelay: '0.4s' }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Tim Pengembang</h3>
            <div className="bg-gradient-to-br from-purple-900 to-indigo-900 text-white p-8 rounded-2xl shadow-xl">
              <div className="grid md:grid-cols-3 gap-8 text-sm">
                <div className="text-center animate-float hover-bounce">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl font-bold shadow-lg">
                    A
                  </div>
                  <div className="font-bold text-lg">Anggota Tim 1</div>
                  <div className="text-purple-300 text-xs mt-1">Lead Developer</div>
                </div>
                <div className="text-center animate-float-delay hover-bounce">
                  <div className="w-20 h-20 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl font-bold shadow-lg">
                    B
                  </div>
                  <div className="font-bold text-lg">Anggota Tim 2</div>
                  <div className="text-purple-300 text-xs mt-1">Content Creator</div>
                </div>
                <div className="text-center animate-float hover-bounce">
                  <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl font-bold shadow-lg">
                    C
                  </div>
                  <div className="font-bold text-lg">Anggota Tim 3</div>
                  <div className="text-purple-300 text-xs mt-1">UI/UX Designer</div>
                </div>
              </div>
              <div className="mt-8 text-center text-purple-300 text-xs">
                <p>* Ganti dengan informasi tim sebenarnya</p>
              </div>
            </div>
          </div>

          {/* Referensi */}
          <div 
            ref={(el) => {
              if (el) sectionRefs.current['references'] = el;
            }}
            id="references"
            className={`mt-12 bg-gray-50 p-6 rounded-xl border border-gray-200 ${isVisible['references'] ? 'fade-in-up' : 'opacity-0'}`}
            style={{ animationDelay: '0.5s' }}
          >
            <h4 className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wider">Referensi</h4>
            <div className="text-xs text-gray-600 space-y-2 leading-relaxed">
              <p>• Badan Siber dan Sandi Negara (BSSN) - Laporan Tahunan Keamanan Siber Indonesia</p>
              <p>• Survei Literasi Digital Nasional: "Kondisi Literasi Digital Masyarakat Indonesia"</p>
              <p>• Eliasta (2016); Hapsari & Pambayun (2023) - Studi Cybercrime di Indonesia</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section 
        // ref={(el) => {
        //   if (el) sectionRefs.current['final-cta'] = el;
        // }}
        id="final-cta" 
        className={`py-20 px-6 bg-gradient-to-br from-purple-600 to-indigo-600 text-white relative overflow-hidden ${isVisible['final-cta'] ? 'fade-in-up' : 'opacity-0'}`}
      >
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 animate-gradient-shift"></div>
        
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <h2 className="text-4xl font-bold mb-6">Saatnya Tingkatkan Literasi Digital Anda</h2>
          <p className="text-lg mb-8 leading-relaxed text-purple-50">
            Bergabunglah dengan ribuan pengguna yang telah meningkatkan kesadaran keamanan digital mereka. 
            Mulai perjalanan pembelajaran Anda hari ini.
          </p>
          <button className="bg-white text-purple-600 px-12 py-5 text-lg font-bold hover:bg-purple-50 transition-all duration-300 rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 animate-float hover-bounce">
            Akses Platform →
          </button>
          <p className="mt-6 text-purple-100 text-sm">
            Platform berbasis web • Tidak perlu instalasi • Akses kapan saja
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 mb-8 text-sm">
            <div>
              <div className="text-white font-bold mb-3 text-lg">CyberLiterature</div>
              <p className="text-xs leading-relaxed">
                Platform edukasi cybercrime untuk meningkatkan literasi keamanan digital masyarakat Indonesia.
              </p>
            </div>
            <div>
              <div className="text-white font-bold mb-3">Program</div>
              <p className="text-xs">PKM-Karsa Cipta</p>
              <p className="text-xs">Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi</p>
            </div>
            <div>
              <div className="text-white font-bold mb-3">Kontak</div>
              <p className="text-xs">Email: info@cyberliterature.id</p>
              <p className="text-xs">Instagram: @cyberliterature</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 text-center text-xs">
            <p>&copy; 2025 CyberLiterature. Program Kreativitas Mahasiswa - Karsa Cipta.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}