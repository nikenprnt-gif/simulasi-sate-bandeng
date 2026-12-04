import React, { useState, useEffect } from 'react';
import {
  CloudSun,
  Wind,
  Droplets,
  Thermometer,
  Wifi,
  Hammer,
  Flame,
  ShieldCheck,
  Leaf,
  Globe,
  Cpu,
  Sparkles,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Waves,
  ArrowRight,
  Package,
  Radio,
  PlayCircle,
  BookOpen,
  Video
} from 'lucide-react';

/**
 * Komponen Utama: Lab Simulasi Interaktif Sate Bandeng
 * Mengintegrasikan:
 * 1. Fisika Klimatologi (Iklim Mikro Tambak, Konveksi Angin, Radiasi Kalor, Kelembapan Udara)
 * 2. Ketahanan Pangan / Ketapang (Pengurangan Water Activity, Penghambatan Mikroba, Daya Simpan)
 * 3. Teknologi & Transformasi Digital / TTD (Sensor IoT, Rekomendasi AI, Cloud & E-Commerce)
 */
const App = () => {
  // State navigasi: 0 = Halaman Orientasi Video YouTube, 1-4 = Tahap Simulasi Lab
  const [activeStage, setActiveStage] = useState(0);

  const stages = [
    {
      id: 1,
      title: 'Tambak & Iklim Mikro',
      badge: 'Klimatologi + IoT',
      color: 'bg-sky-500',
      border: 'border-sky-700',
      lightBg: 'bg-sky-100',
      text: 'text-sky-800',
      icon: <CloudSun size={22} />
    },
    {
      id: 2,
      title: 'Ekstraksi & Difusi',
      badge: 'Fisika + Ketapang',
      color: 'bg-amber-500',
      border: 'border-amber-700',
      lightBg: 'bg-amber-100',
      text: 'text-amber-800',
      icon: <Hammer size={22} />
    },
    {
      id: 3,
      title: 'Panggang & Awet',
      badge: 'Klimatologi + AI',
      color: 'bg-orange-500',
      border: 'border-orange-700',
      lightBg: 'bg-orange-100',
      text: 'text-orange-800',
      icon: <Flame size={22} />
    },
    {
      id: 4,
      title: 'Daun Pisang & Cloud',
      badge: 'Fisika + E-Commerce',
      color: 'bg-emerald-500',
      border: 'border-emerald-700',
      lightBg: 'bg-emerald-100',
      text: 'text-emerald-800',
      icon: <Leaf size={22} />
    }
  ];

  return (
    <div className="min-h-screen bg-[#FFFBEB] text-slate-800 font-sans selection:bg-amber-300 pb-12">
      {/* Header Gamifikasi */}
      <header className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-white border-b-8 border-orange-700 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white rounded-2xl border-b-4 border-amber-200 flex items-center justify-center shadow-md transform -rotate-3">
              {/* Ikon Ikan Bandeng SVG Kustom */}
              <svg viewBox="0 0 64 64" className="w-10 h-10">
                <path
                  d="M8 32 C18 16, 40 16, 52 28 L60 20 L57 32 L60 44 L52 36 C40 48, 18 48, 8 32 Z"
                  fill="#0284C7"
                  stroke="#0369A1"
                  strokeWidth="3"
                />
                <circle cx="18" cy="29" r="2.5" fill="#FFFFFF" />
                <circle cx="18" cy="29" r="1.2" fill="#0F172A" />
                <path d="M26 24 Q30 32 26 40" stroke="#7DD3FC" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <path d="M34 23 Q38 32 34 41" stroke="#7DD3FC" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-amber-900/40 text-amber-100 text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                  Lab Interaktif Pangan Banten
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-black tracking-tight drop-shadow-sm">
                Simulasi Sate Bandeng 3-in-1
              </h1>
              <p className="text-amber-100 text-xs md:text-sm font-semibold">
                Fisika Klimatologi • Ketahanan Pangan • Transformasi Digital
              </p>
            </div>
          </div>

          {/* Indikator Mata Kuliah Terintegrasi */}
          <div className="flex flex-wrap justify-center gap-2">
            <span className="bg-sky-600/90 border-2 border-sky-300 px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-sm">
              <CloudSun size={15} /> Fisika Klimatologi
            </span>
            <span className="bg-emerald-600/90 border-2 border-emerald-300 px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-sm">
              <ShieldCheck size={15} /> Ketahanan Pangan
            </span>
            <span className="bg-indigo-600/90 border-2 border-indigo-300 px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-sm">
              <Cpu size={15} /> TTD (IoT & AI)
            </span>
          </div>
        </div>
      </header>

      {/* Navigasi Tahapan (Bouncy 3D Tabs) */}
      <nav className="max-w-6xl mx-auto px-4 mt-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {/* Tab 0: Orientasi Video YouTube */}
          <button
            onClick={() => setActiveStage(0)}
            className={`group relative p-3.5 rounded-2xl text-left transition-all duration-150 flex items-center gap-3 cursor-pointer col-span-2 sm:col-span-1
              ${
                activeStage === 0
                  ? 'bg-rose-600 text-white translate-y-1 border-b-2 border-rose-800 shadow-inner'
                  : 'bg-white text-slate-700 border-2 border-slate-200 border-b-4 hover:-translate-y-0.5 hover:border-rose-400 shadow-sm'
              }`}
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-black
              ${activeStage === 0 ? 'bg-white/25 text-white' : 'bg-rose-100 text-rose-700'}`}
            >
              <Video size={22} />
            </div>
            <div className="overflow-hidden">
              <div className={`text-[11px] font-extrabold uppercase tracking-wider truncate ${activeStage === 0 ? 'text-white/90' : 'text-slate-400'}`}>
                Orientasi Awal
              </div>
              <div className="font-black text-sm md:text-base truncate">Video Proses</div>
            </div>
          </button>

          {stages.map((st) => {
            const isActive = activeStage === st.id;
            return (
              <button
                key={st.id}
                onClick={() => setActiveStage(st.id)}
                className={`group relative p-3.5 rounded-2xl text-left transition-all duration-150 flex items-center gap-3 cursor-pointer
                  ${
                    isActive
                      ? `${st.color} text-white translate-y-1 border-b-2 ${st.border} shadow-inner`
                      : `bg-white text-slate-700 border-2 border-slate-200 border-b-4 hover:-translate-y-0.5 hover:border-amber-400 shadow-sm`
                  }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-black
                  ${isActive ? 'bg-white/25 text-white' : `${st.lightBg} ${st.text}`}`}
                >
                  {st.icon}
                </div>
                <div className="overflow-hidden">
                  <div className={`text-[11px] font-extrabold uppercase tracking-wider truncate ${isActive ? 'text-white/90' : 'text-slate-400'}`}>
                    Tahap {st.id} • {st.badge}
                  </div>
                  <div className="font-black text-sm md:text-base truncate">{st.title}</div>
                </div>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Area Utama Laboratorium Simulasi */}
      <main className="max-w-6xl mx-auto px-4 mt-6">
        <div className="bg-white rounded-[2rem] border-4 border-amber-200 border-b-8 shadow-xl p-5 md:p-8">
          {activeStage === 0 && <Stage0VideoOrientation onStart={() => setActiveStage(1)} />}
          {activeStage === 1 && <Stage1Microclimate onNext={() => setActiveStage(2)} />}
          {activeStage === 2 && <Stage2Diffusion onNext={() => setActiveStage(3)} />}
          {activeStage === 3 && <Stage3RoastingPreservation onNext={() => setActiveStage(4)} />}
          {activeStage === 4 && <Stage4PackagingDistribution onRestart={() => setActiveStage(0)} />}
        </div>
      </main>
    </div>
  );
};

/* ============================================================================
 * HALAMAN ORIENTASI AWAL: VIDEO YOUTUBE PROSES PEMBUATAN SATE BANDENG
 * ============================================================================ */
const Stage0VideoOrientation = ({ onStart }) => {
  return (
    <div className="space-y-6">
      {/* Banner Orientasi */}
      <div className="bg-gradient-to-r from-amber-50 via-orange-50 to-rose-50 border-2 border-amber-200 rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="bg-rose-600 text-white p-3 rounded-2xl shrink-0 shadow-sm">
            <PlayCircle size={28} />
          </div>
          <div>
            <span className="inline-block bg-rose-100 text-rose-800 text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-1">
              Tahap Orientasi • Pengamatan Awal
            </span>
            <h2 className="text-xl md:text-2xl font-black text-slate-900">
              Orientasi Proses Pembuatan Sate Bandeng Khas Banten
            </h2>
            <p className="text-sm text-slate-700 font-medium mt-0.5">
              Simak tayangan video berikut secara saksama untuk mengamati tahapan pengolahan tradisional Sate Bandeng sebelum melakukan eksperimen pada simulasi laboratorium.
            </p>
          </div>
        </div>
      </div>

      {/* Pemutar Video YouTube Responsif di Tengah */}
      <div className="max-w-4xl mx-auto">
        <div className="relative w-full aspect-video rounded-3xl overflow-hidden border-4 border-slate-800 shadow-2xl bg-slate-950">
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/6yvBrCAtUSY?si=MjeV7ofm-RqqeHW_"
            title="Video Orientasi Proses Pembuatan Sate Bandeng"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>

      {/* Panduan Observasi & Tombol Mulai Simulasi */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
        <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-4">
          <div className="text-xs font-black text-sky-800 uppercase mb-1">1. Aspek Klimatologi</div>
          <p className="text-xs text-sky-950 font-medium leading-relaxed">
            Amati bagaimana kondisi suhu pesisir, angin, dan bara api memengaruhi bahan baku ikan serta laju pengeringan saat pemanggangan.
          </p>
        </div>
        <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4">
          <div className="text-xs font-black text-amber-800 uppercase mb-1">2. Aspek Ketahanan Pangan</div>
          <p className="text-xs text-amber-950 font-medium leading-relaxed">
            Perhatikan teknik pemukulan daging untuk pemisahan duri, peresapan bumbu, serta pemanggangan sebagai metode pengawetan alami.
          </p>
        </div>
        <div className="bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-4">
          <div className="text-xs font-black text-indigo-800 uppercase mb-1">3. Transformasi Digital</div>
          <p className="text-xs text-indigo-950 font-medium leading-relaxed">
            Identifikasi peluang modernisasi melalui sensor IoT, kontrol AI, dan pemasaran digital (Cloud & E-Commerce) pada produk lokal.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50 p-4 rounded-2xl border-2 border-slate-200">
        <div className="text-xs md:text-sm font-bold text-slate-700 text-center sm:text-left">
          Sudah selesai mengamati video proses pembuatan Sate Bandeng? Mari masuk ke ruang praktikum virtual!
        </div>
        <button
          onClick={onStart}
          className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-black rounded-2xl border-b-4 border-orange-800 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer shrink-0"
        >
          Mulai Simulasi Laboratorium <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
 * TAHAP 1: TAMBAK & IKLIM MIKRO (FISIKA KLIMATOLOGI + TTD IoT)
 * ============================================================================ */
const Stage1Microclimate = ({ onNext }) => {
  const [airTemp, setAirTemp] = useState(31); // Suhu Udara (°C) 24 - 38
  const [windSpeed, setWindSpeed] = useState(3.5); // Kecepatan Angin Laut (m/s) 0 - 10
  const [humidity, setHumidity] = useState(72); // Kelembapan Udara (%) 40 - 95
  const [autoIoT, setAutoIoT] = useState(true); // Kontrol Otomatis Aerator IoT
  const [manualAerator, setManualAerator] = useState(false);

  // Perhitungan Fisika Klimatologi: Laju Evaporasi (Rumus Dalton sederhana: E ~ (es - ea) * f(u))
  // Semakin tinggi suhu, angin kencang, dan kelembapan rendah -> evaporasi meningkat
  const vaporDeficit = Math.max(0.2, (airTemp - 20) * (1 - humidity / 115));
  const evaporationRate = Number((vaporDeficit * (0.4 + windSpeed * 0.15)).toFixed(2)); // mm/jam

  // Salinitas tambak naik jika evaporasi tinggi (air menguap, garam tertinggal)
  const salinity = Number((18 + evaporationRate * 2.4).toFixed(1)); // ppt (optimal bandeng: 15 - 28 ppt)

  // Logika IoT Aerator: aktif otomatis jika salinitas > 28 atau suhu > 34
  const needsAeration = salinity > 28 || airTemp > 34;
  const aeratorActive = autoIoT ? needsAeration : manualAerator;

  // Oksigen Terlarut (DO - mg/L): turun saat suhu tinggi, naik saat angin atau aerator aktif
  const rawDO = 7.5 - (airTemp - 24) * 0.22 + windSpeed * 0.18 + (aeratorActive ? 2.4 : 0);
  const dissolvedOxygen = Number(Math.min(10, Math.max(1.8, rawDO)).toFixed(1));

  // Kualitas Bahan Baku Ikan Bandeng (Ketahanan Pangan Hulu)
  const isFresh = dissolvedOxygen >= 5.0 && salinity <= 31;

  return (
    <div className="space-y-6">
      {/* Banner Konteks */}
      <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="bg-sky-500 text-white p-2.5 rounded-xl shrink-0 mt-0.5">
            <CloudSun size={24} />
          </div>
          <div>
            <h2 className="text-lg md:text-xl font-black text-sky-950">
              Tahap 1: Iklim Mikro Tambak Pesisir Banten & Sensor IoT
            </h2>
            <p className="text-sm text-sky-800 font-medium">
              Ubah parameter cuaca mikro (Suhu, Angin Laut, Kelembapan) untuk mengamati <strong>laju evaporasi & salinitas air</strong>, lalu lihat bagaimana <strong>IoT Aerator</strong> menjaga kesegaran bahan baku bandeng.
            </p>
          </div>
        </div>
        <span className="bg-sky-600 text-white text-xs font-extrabold px-3 py-1.5 rounded-xl shrink-0">
          Hukum Dalton Evaporasi
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Visualisasi Tambak Interaktif (Kiri - 7 Kolom) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="relative h-80 rounded-3xl overflow-hidden border-4 border-sky-300 shadow-inner bg-gradient-to-b from-sky-300 via-sky-200 to-amber-100">
            {/* Matahari (intensitas mengikuti suhu) */}
            <div
              className="absolute top-5 right-6 rounded-full bg-amber-400 transition-all duration-300 flex items-center justify-center"
              style={{
                width: `${40 + (airTemp - 24) * 2.2}px`,
                height: `${40 + (airTemp - 24) * 2.2}px`,
                boxShadow: `0 0 ${15 + (airTemp - 24) * 3}px #F59E0B`
              }}
            >
              <div className="w-3/4 h-3/4 rounded-full bg-yellow-200 opacity-80" />
            </div>

            {/* Awan & Partikel Kelembapan */}
            <div
              className="absolute top-6 left-8 transition-opacity duration-300"
              style={{ opacity: humidity / 100 }}
            >
              <div className="flex items-center">
                <div className="w-14 h-10 bg-white rounded-full shadow-sm" />
                <div className="w-16 h-12 bg-white rounded-full -ml-6 -mt-3 shadow-sm" />
                <div className="w-12 h-9 bg-white rounded-full -ml-5 shadow-sm" />
              </div>
              <span className="text-[11px] font-extrabold text-sky-900 bg-white/70 px-2 py-0.5 rounded-full">
                RH: {humidity}%
              </span>
            </div>

            {/* Garis Angin Laut Animasi */}
            {windSpeed > 0.5 && (
              <div className="absolute top-20 inset-x-0 flex flex-col gap-3 pointer-events-none px-6">
                <div
                  className="h-1 bg-white/70 rounded-full animate-pulse"
                  style={{ width: `${Math.min(90, windSpeed * 9)}%` }}
                />
                <div
                  className="h-1 bg-white/50 rounded-full ml-12 animate-pulse"
                  style={{ width: `${Math.min(80, windSpeed * 8)}%` }}
                />
              </div>
            )}

            {/* Panah Penguapan (Evaporasi Air ke Udara) */}
            <div className="absolute bottom-36 inset-x-0 flex justify-around px-12 pointer-events-none">
              {Array.from({ length: Math.min(6, Math.max(1, Math.round(evaporationRate))) }).map((_, idx) => (
                <div key={idx} className="flex flex-col items-center animate-bounce text-sky-700 font-black text-xs">
                  <span>↑</span>
                  <span className="text-[10px] bg-white/80 px-1 rounded">H₂O</span>
                </div>
              ))}
            </div>

            {/* Air Tambak */}
            <div
              className="absolute bottom-0 inset-x-0 h-36 transition-colors duration-500 border-t-4 border-teal-400"
              style={{
                backgroundColor: salinity > 29 ? '#0E7490' : '#0284C7'
              }}
            >
              {/* Gelombang & Gelembung Aerator IoT */}
              {aeratorActive && (
                <div className="absolute left-6 top-2 flex items-center gap-1">
                  <div className="bg-slate-900 text-emerald-400 text-[10px] font-mono font-bold px-2 py-1 rounded-lg border border-emerald-400 flex items-center gap-1 shadow">
                    <Radio size={12} className="animate-ping" /> AERATOR ON
                  </div>
                  <div className="flex gap-1.5 ml-2">
                    <span className="w-3 h-3 bg-white/80 rounded-full animate-ping" />
                    <span className="w-2.5 h-2.5 bg-cyan-200 rounded-full animate-bounce" />
                    <span className="w-3.5 h-3.5 bg-white/70 rounded-full animate-pulse" />
                  </div>
                </div>
              )}

              {/* Sensor Pelampung IoT di Tambak */}
              <div className="absolute right-6 -top-6 flex flex-col items-center">
                <div className="bg-indigo-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow flex items-center gap-1">
                  <Wifi size={10} /> Node IoT
                </div>
                <div className="w-3 h-6 bg-amber-400 border-2 border-slate-800 rounded-t-full" />
                <div className="w-8 h-3 bg-orange-500 rounded-full border-2 border-slate-800" />
              </div>

              {/* Ikan Bandeng Berenang di Dalam Tambak */}
              <div className="h-full flex items-center justify-center gap-8 px-6 pt-4">
                {[1, 2, 3].map((fish) => (
                  <div
                    key={fish}
                    className={`transition-transform duration-500 ${
                      isFresh ? 'animate-pulse' : 'rotate-12 opacity-75'
                    }`}
                  >
                    <svg viewBox="0 0 80 40" className="w-20 h-10 drop-shadow">
                      <path
                        d="M10 20 C22 6, 48 6, 62 17 L74 8 L70 20 L74 32 L62 23 C48 34, 22 34, 10 20 Z"
                        fill={isFresh ? '#E0F2FE' : '#FDE68A'}
                        stroke="#0369A1"
                        strokeWidth="2.5"
                      />
                      <circle cx="20" cy="18" r="2" fill="#0F172A" />
                    </svg>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Kartu Telemetri Real-Time */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-3 text-center">
              <div className="text-xs font-bold text-slate-500">Laju Evaporasi</div>
              <div className="text-xl font-black text-sky-600">{evaporationRate} mm/j</div>
              <div className="text-[11px] font-semibold text-slate-400">Penguapan Air</div>
            </div>
            <div className={`border-2 rounded-2xl p-3 text-center ${salinity > 28 ? 'bg-amber-50 border-amber-400' : 'bg-slate-50 border-slate-200'}`}>
              <div className="text-xs font-bold text-slate-500">Salinitas Tambak</div>
              <div className={`text-xl font-black ${salinity > 28 ? 'text-amber-600' : 'text-teal-600'}`}>
                {salinity} ppt
              </div>
              <div className="text-[11px] font-semibold text-slate-400">Ideal: 15–28 ppt</div>
            </div>
            <div className={`border-2 rounded-2xl p-3 text-center ${dissolvedOxygen < 5 ? 'bg-rose-50 border-rose-400' : 'bg-emerald-50 border-emerald-300'}`}>
              <div className="text-xs font-bold text-slate-500">Oksigen (DO)</div>
              <div className={`text-xl font-black ${dissolvedOxygen < 5 ? 'text-rose-600' : 'text-emerald-600'}`}>
                {dissolvedOxygen} mg/L
              </div>
              <div className="text-[11px] font-semibold text-slate-400">Min: 5.0 mg/L</div>
            </div>
          </div>
        </div>

        {/* Panel Kontrol Variabel Iklim & IoT (Kanan - 5 Kolom) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4 bg-slate-50 p-5 rounded-3xl border-2 border-slate-200">
          <div className="space-y-4">
            <h3 className="font-black text-slate-800 text-base flex items-center gap-2">
              <Thermometer className="text-sky-600" size={20} /> Kontrol Iklim Mikro Pesisir
            </h3>

            {/* Slider Suhu Udara */}
            <div>
              <div className="flex justify-between text-sm font-extrabold mb-1">
                <span className="text-slate-700">Suhu Udara Pesisir</span>
                <span className="text-orange-600">{airTemp}°C</span>
              </div>
              <input
                type="range"
                min="24"
                max="38"
                step="0.5"
                value={airTemp}
                onChange={(e) => setAirTemp(Number(e.target.value))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
              <div className="flex justify-between text-[11px] font-bold text-slate-400 mt-0.5">
                <span>24°C (Sejuk/Mendung)</span>
                <span>38°C (Kemarau Terik)</span>
              </div>
            </div>

            {/* Slider Kecepatan Angin Laut */}
            <div>
              <div className="flex justify-between text-sm font-extrabold mb-1">
                <span className="text-slate-700">Kecepatan Angin Laut</span>
                <span className="text-sky-600">{windSpeed} m/s</span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                step="0.5"
                value={windSpeed}
                onChange={(e) => setWindSpeed(Number(e.target.value))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-500"
              />
              <div className="flex justify-between text-[11px] font-bold text-slate-400 mt-0.5">
                <span>0 m/s (Tenang)</span>
                <span>10 m/s (Angin Kencang)</span>
              </div>
            </div>

            {/* Slider Kelembapan Relatif */}
            <div>
              <div className="flex justify-between text-sm font-extrabold mb-1">
                <span className="text-slate-700">Kelembapan Udara (RH)</span>
                <span className="text-teal-600">{humidity}%</span>
              </div>
              <input
                type="range"
                min="40"
                max="95"
                step="1"
                value={humidity}
                onChange={(e) => setHumidity(Number(e.target.value))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-500"
              />
              <div className="flex justify-between text-[11px] font-bold text-slate-400 mt-0.5">
                <span>40% (Kering)</span>
                <span>95% (Lembap/Hujan)</span>
              </div>
            </div>

            {/* Panel Otomasi IoT */}
            <div className="bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-indigo-900 flex items-center gap-1.5">
                  <Wifi size={16} className="text-indigo-600" /> Sistem Otomasi IoT Tambak
                </span>
                <button
                  onClick={() => setAutoIoT(!autoIoT)}
                  className={`px-3 py-1 rounded-full text-xs font-black transition-colors cursor-pointer ${
                    autoIoT ? 'bg-indigo-600 text-white' : 'bg-slate-300 text-slate-700'
                  }`}
                >
                  {autoIoT ? 'AUTO: ON' : 'MANUAL'}
                </button>
              </div>
              {!autoIoT && (
                <button
                  onClick={() => setManualAerator(!manualAerator)}
                  className={`w-full py-2 rounded-xl text-xs font-black border-b-4 transition-all cursor-pointer ${
                    manualAerator
                      ? 'bg-emerald-500 border-emerald-700 text-white'
                      : 'bg-white border-slate-300 text-slate-700'
                  }`}
                >
                  {manualAerator ? 'Matikan Kincir Aerator' : 'Nyalakan Kincir Aerator'}
                </button>
              )}
              <p className="text-xs text-indigo-800 font-medium leading-snug">
                {autoIoT
                  ? needsAeration
                    ? '⚡ Sensor mendeteksi kenaikan salinitas/suhu! Aerator IoT menyala otomatis menjaga suplai O₂.'
                    : '✅ Iklim mikro tambak stabil. Sensor memantau kualitas air secara real-time ke Cloud.'
                  : 'Mode manual aktif: Nyalakan aerator jika oksigen (DO) turun di bawah 5.0 mg/L.'}
              </p>
            </div>
          </div>

          {/* Status & Tombol Lanjut */}
          <div className="space-y-3 pt-2">
            <div
              className={`p-3 rounded-2xl border-2 flex items-center gap-2.5 text-xs font-bold ${
                isFresh
                  ? 'bg-emerald-100 border-emerald-300 text-emerald-900'
                  : 'bg-rose-100 border-rose-300 text-rose-900'
              }`}
            >
              {isFresh ? <CheckCircle2 className="shrink-0 text-emerald-600" size={20} /> : <AlertTriangle className="shrink-0 text-rose-600" size={20} />}
              <span>
                {isFresh
                  ? 'Bahan Baku Bandeng Segar! Siap dipanen untuk pengolahan Sate Bandeng.'
                  : 'Stres Lingkungan! Oksigen terlalu rendah akibat iklim panas/salinitas tinggi.'}
              </span>
            </div>

            <button
              onClick={onNext}
              className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-white font-black rounded-2xl border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 shadow cursor-pointer"
            >
              Lanjut ke Tahap 2: Ekstraksi & Difusi <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * TAHAP 2: TEKNOLOGI PANGAN TRADISIONAL - EKSTRAKSI DURI & DIFUSI BUMBU
 * ============================================================================ */
const Stage2Diffusion = ({ onNext }) => {
  const [smashLevel, setSmashLevel] = useState(0); // 0 - 100% tingkat penghancuran serat daging
  const [marinationTime, setMarinationTime] = useState(15); // 5 - 60 menit
  const [saltConcentration, setSaltConcentration] = useState(12); // % konsentrasi bumbu & garam

  // Konsep Fisika:
  // 1. Pemukulan menghancurkan struktur serat & duri halus -> memperluas luas permukaan sentuh (A)
  const surfaceAreaMultiplier = Number((1 + (smashLevel / 100) * 3.5).toFixed(1)); // 1.0x hingga 4.5x
  const boneRemovalPercent = Math.min(100, Math.round(smashLevel * 1.15));

  // 2. Hukum Fick Difusi: Fluks difusi sebanding dengan luas permukaan (A), gradien konsentrasi, dan waktu
  const diffusionEfficiency = Math.min(
    100,
    Math.round((surfaceAreaMultiplier / 4.5) * (marinationTime / 60) * (saltConcentration / 15) * 115)
  );

  // 3. Osmosis: Perpindahan air keluar dari jaringan ikan akibat larutan bumbu hipertonik
  const waterLossOsmosis = Number(((saltConcentration / 20) * (marinationTime / 60) * 14).toFixed(1)); // % air keluar

  const handlePoundMeat = () => {
    setSmashLevel((prev) => Math.min(100, prev + 20));
  };

  return (
    <div className="space-y-6">
      {/* Banner Konteks */}
      <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="bg-amber-500 text-white p-2.5 rounded-xl shrink-0 mt-0.5">
            <Hammer size={24} />
          </div>
          <div>
            <h2 className="text-lg md:text-xl font-black text-amber-950">
              Tahap 2: Teknologi Tradisional Pemisahan Duri, Difusi & Osmosis
            </h2>
            <p className="text-sm text-amber-900 font-medium">
              Pukul daging bandeng untuk memisahkan duri halus dan <strong>memperluas luas permukaan sentuh (A)</strong>. Amati pergerakan mikroskopis <strong>difusi bumbu</strong> ke dalam serat dan <strong>osmosis air</strong> keluar.
            </p>
          </div>
        </div>
        <span className="bg-amber-600 text-white text-xs font-extrabold px-3 py-1.5 rounded-xl shrink-0">
          Difusi & Osmosis
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Visualisasi Mikroskopis Serat Daging & Partikel (7 Kolom) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="relative h-80 rounded-3xl border-4 border-amber-300 bg-gradient-to-br from-rose-50 via-amber-50 to-orange-100 p-5 flex flex-col justify-between overflow-hidden shadow-inner">
            {/* Label Lensa Mikroskop */}
            <div className="flex justify-between items-center z-10">
              <span className="bg-slate-900/80 text-amber-300 text-xs font-extrabold px-3 py-1 rounded-full">
                🔬 Tampilan Mikroskopis Jaringan Daging
              </span>
              <span className="bg-white/90 text-slate-800 text-xs font-black px-3 py-1 rounded-full border border-amber-300">
                Luas Sentuh (A): {surfaceAreaMultiplier}x
              </span>
            </div>

            {/* Simulasi Visual Daging & Duri */}
            <div className="relative flex-1 my-3 flex items-center justify-center">
              <div
                className="relative bg-rose-300 border-4 border-rose-500 rounded-3xl transition-all duration-300 flex items-center justify-center overflow-hidden shadow-md"
                style={{
                  width: `${55 + smashLevel * 0.38}%`,
                  height: `${82 - smashLevel * 0.22}%`
                }}
              >
                {/* Serat-serat Daging (makin renggang saat dipukul) */}
                <div
                  className="absolute inset-0 flex flex-col justify-around py-2 opacity-40"
                  style={{ gap: `${2 + smashLevel * 0.08}px` }}
                >
                  {[1, 2, 3, 4, 5].map((line) => (
                    <div key={line} className="w-full h-1 bg-rose-700 rounded-full" />
                  ))}
                </div>

                {/* Duri Halus (Menghilang seiring pemukulan & ekstraksi) */}
                {boneRemovalPercent < 100 && (
                  <div
                    className="absolute inset-0 flex items-center justify-around px-6 transition-opacity duration-300"
                    style={{ opacity: 1 - boneRemovalPercent / 100 }}
                  >
                    {[1, 2, 3, 4].map((bone) => (
                      <div
                        key={bone}
                        className="w-1 h-12 bg-white rounded-full transform rotate-45 shadow-sm"
                        title="Duri Halus Bandeng"
                      />
                    ))}
                  </div>
                )}

                {/* Partikel Bumbu Berdifusi Masuk (Titik Kuning/Oranye/Hijau) */}
                {Array.from({ length: Math.round(diffusionEfficiency * 0.45) }).map((_, idx) => {
                  const topPos = ((idx * 37) % 80) + 10;
                  const leftPos = ((idx * 53) % 84) + 8;
                  const colors = ['bg-amber-500', 'bg-yellow-400', 'bg-orange-600', 'bg-emerald-600'];
                  return (
                    <div
                      key={idx}
                      className={`absolute w-2.5 h-2.5 rounded-full ${colors[idx % colors.length]} border border-white shadow-sm transition-all duration-500`}
                      style={{ top: `${topPos}%`, left: `${leftPos}%` }}
                    />
                  );
                })}

                <span className="relative z-10 bg-white/85 px-3 py-1 rounded-xl text-xs font-black text-rose-900 shadow-sm">
                  {boneRemovalPercent >= 100
                    ? '✨ Duri Terpisah & Serat Siap Difusi!'
                    : `Duri Terpisah: ${boneRemovalPercent}%`}
                </span>
              </div>

              {/* Indikator Osmosis Air Keluar */}
              {waterLossOsmosis > 1 && (
                <div className="absolute right-2 inset-y-4 flex flex-col justify-around pointer-events-none">
                  {Array.from({ length: Math.min(4, Math.ceil(waterLossOsmosis / 3)) }).map((_, i) => (
                    <span
                      key={i}
                      className="bg-sky-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full animate-pulse shadow"
                    >
                      H₂O Keluar →
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Legenda Partikel */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-bold text-slate-700 bg-white/80 py-2 px-3 rounded-xl">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" /> Partikel Bumbu (Difusi Masuk)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-sky-500 inline-block" /> Molekul Air (Osmosis Keluar)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-1 bg-white border border-slate-400 inline-block" /> Duri Halus
              </span>
            </div>
          </div>

          {/* Kartu Indikator Fisika Pangan */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-3 text-center">
              <div className="text-xs font-bold text-slate-500">Ekstraksi Duri</div>
              <div className="text-xl font-black text-amber-600">{boneRemovalPercent}%</div>
              <div className="text-[11px] font-semibold text-slate-400">Aman Dikonsumsi</div>
            </div>
            <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-3 text-center">
              <div className="text-xs font-bold text-slate-500">Peresapan Difusi</div>
              <div className="text-xl font-black text-emerald-600">{diffusionEfficiency}%</div>
              <div className="text-[11px] font-semibold text-slate-400">Hukum Fick</div>
            </div>
            <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-3 text-center">
              <div className="text-xs font-bold text-slate-500">Osmosis Air</div>
              <div className="text-xl font-black text-sky-600">-{waterLossOsmosis}%</div>
              <div className="text-[11px] font-semibold text-slate-400">Kadar Air Berkurang</div>
            </div>
          </div>

          {/* REVISI DOSEN: Penjelasan Konsep Dasar (Pengetahuan Awal Sebelum Menganalisis Simulasi) */}
          <div className="bg-amber-50/90 border-2 border-amber-300 rounded-2xl p-4 space-y-2.5 shadow-sm">
            <div className="flex items-center gap-2 text-amber-950 font-black text-sm">
              <BookOpen size={18} className="text-amber-600 shrink-0" />
              <span>Konsep Dasar Fisika & Teknologi Pangan Tradisional (Pengetahuan Awal)</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
              <div className="bg-white p-3 rounded-xl border border-amber-200">
                <div className="font-black text-amber-700 mb-1">1. Difusi (Hukum Fick)</div>
                <p className="text-slate-600 leading-relaxed">
                  Perpindahan partikel zat terlarut (molekul bumbu dan rempah) dari konsentrasi tinggi ke konsentrasi rendah di dalam serat daging ikan. Pemukulan daging memperluas luas permukaan sentuh (<strong>A</strong>) sehingga laju difusi meningkat drastis.
                </p>
              </div>
              <div className="bg-white p-3 rounded-xl border border-sky-200">
                <div className="font-black text-sky-700 mb-1">2. Osmosis Air</div>
                <p className="text-slate-600 leading-relaxed">
                  Perpindahan molekul air (<strong>H₂O</strong>) keluar dari sel daging ikan (hipotonik) menembus membran semipermeabel menuju larutan garam/bumbu pekat di luar (hipertonik), yang menurunkan kadar air bebas awal.
                </p>
              </div>
              <div className="bg-white p-3 rounded-xl border border-rose-200">
                <div className="font-black text-rose-700 mb-1">3. Teknologi Pemisahan Duri Tradisional</div>
                <p className="text-slate-600 leading-relaxed">
                  Teknik mekanis memukul dan menghancurkan jaringan otot bandeng untuk melepaskan ratusan duri halus tanpa merusak kulit ikan.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Panel Kontrol Teknologi Pangan Tradisional (5 Kolom) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4 bg-slate-50 p-5 rounded-3xl border-2 border-slate-200">
          <div className="space-y-4">
            <h3 className="font-black text-slate-800 text-base">
              Eksperimen Pengolahan Tradisional
            </h3>

            {/* Tombol Aksi Memukul Daging */}
            <div className="bg-white p-4 rounded-2xl border-2 border-amber-200 space-y-2.5">
              <div className="flex justify-between items-center">
                <span className="text-sm font-extrabold text-slate-700">1. Pemukulan & Penghancuran Daging</span>
                <span className="text-xs font-black bg-amber-100 text-amber-800 px-2 py-0.5 rounded-lg">
                  {smashLevel}%
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handlePoundMeat}
                  disabled={smashLevel >= 100}
                  className={`flex-1 py-3 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    smashLevel >= 100
                      ? 'bg-emerald-500 text-white border-b-4 border-emerald-700'
                      : 'bg-amber-500 hover:bg-amber-400 text-white border-b-4 border-amber-700 active:border-b-0 active:translate-y-1'
                  }`}
                >
                  <Hammer size={18} />
                  {smashLevel >= 100 ? 'Serat Halus Maksimal!' : 'Pukul Daging (+20%)'}
                </button>
                {smashLevel > 0 && (
                  <button
                    onClick={() => setSmashLevel(0)}
                    className="px-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl font-bold text-xs cursor-pointer"
                    title="Reset Pemukulan"
                  >
                    <RefreshCw size={16} />
                  </button>
                )}
              </div>
              <p className="text-[11px] text-slate-500 font-medium">
                Memukul daging memisahkan duri dari serat sekaligus memperluas permukaan sentuh (A) agar bumbu mudah berdifusi.
              </p>
            </div>

            {/* Slider Konsentrasi Bumbu & Garam (Osmosis) */}
            <div>
              <div className="flex justify-between text-sm font-extrabold mb-1">
                <span className="text-slate-700">2. Konsentrasi Bumbu & Garam</span>
                <span className="text-orange-600">{saltConcentration}%</span>
              </div>
              <input
                type="range"
                min="4"
                max="20"
                step="1"
                value={saltConcentration}
                onChange={(e) => setSaltConcentration(Number(e.target.value))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
              <div className="flex justify-between text-[11px] font-bold text-slate-400 mt-0.5">
                <span>4% (Encer)</span>
                <span>20% (Pekat / Hipertonik)</span>
              </div>
            </div>

            {/* Slider Waktu Marinasi */}
            <div>
              <div className="flex justify-between text-sm font-extrabold mb-1">
                <span className="text-slate-700">3. Durasi Marinasi Adonan</span>
                <span className="text-emerald-600">{marinationTime} Menit</span>
              </div>
              <input
                type="range"
                min="5"
                max="60"
                step="5"
                value={marinationTime}
                onChange={(e) => setMarinationTime(Number(e.target.value))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[11px] font-bold text-slate-400 mt-0.5">
                <span>5 Menit</span>
                <span>60 Menit</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="bg-amber-100/80 border-2 border-amber-300 rounded-2xl p-3 text-xs font-bold text-amber-950">
              💡 <strong>Kaitan Ketahanan Pangan:</strong> Garam & rempah menurunkan air bebas lewat osmosis, menciptakan pengawetan alami sebelum proses pemanggangan!
            </div>

            <button
              onClick={onNext}
              className="w-full py-3.5 bg-orange-500 hover:bg-orange-400 text-white font-black rounded-2xl border-b-4 border-orange-700 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 shadow cursor-pointer"
            >
              Lanjut ke Tahap 3: Pemanggangan & Iklim <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * TAHAP 3: PEMANGGANGAN & PENGAWETAN IKLIM (KLIMATOLOGI + KETAPANG + TTD AI/IoT)
 * ============================================================================ */
const Stage3RoastingPreservation = ({ onNext }) => {
  const [charcoalHeat, setCharcoalHeat] = useState(75); // Intensitas Radiasi Bara (%) 20 - 100
  const [grillDistance, setGrillDistance] = useState(12); // Jarak dari bara (cm) 5 - 25
  const [ambientWind, setAmbientWind] = useState(2.5); // Kecepatan angin konveksi (m/s) 0 - 8
  const [seasonMode, setSeasonMode] = useState('rainy'); // 'dry' (Kemarau RH 60%) vs 'rainy' (Hujan RH 90%)

  // Fisika Kalor:
  // Radiasi kalor berbanding terbalik dengan kuadrat jarak, konveksi dipengaruhi angin sekitar
  const distanceFactor = Math.max(0.35, 18 / (grillDistance + 6));
  const convectiveLoss = ambientWind * 14; // Angin kencang membuang panas konveksi ke udara
  const chamberTemp = Math.round(65 + charcoalHeat * 1.9 * distanceFactor - convectiveLoss);

  // Ketahanan Pangan: Penurunan Water Activity (aw)
  // Ikan mentah aw ~ 0.98. Bakteri pembusuk terhambat jika aw <= 0.85
  const ambientRHPenalty = seasonMode === 'rainy' ? 0.04 : 0;
  const effectiveHeating = Math.max(0, (chamberTemp - 70) / 140);
  const waterActivity = Number(
    Math.min(0.98, Math.max(0.72, 0.98 - effectiveHeating * 0.24 + ambientRHPenalty)).toFixed(2)
  );

  // Daya Simpan Produk (Hari di suhu ruang)
  const shelfLifeDays =
    waterActivity <= 0.80
      ? 5
      : waterActivity <= 0.85
      ? 4
      : waterActivity <= 0.90
      ? 2
      : 1;

  const isBurned = chamberTemp > 215;
  const isPreserved = waterActivity <= 0.85 && !isBurned;

  // Rekomendasi AI (Materi 5 TTD)
  const getAIRecommendation = () => {
    if (isBurned) {
      return '⚠️ AI Alert: Fluks radiasi terlalu tinggi! Naikkan jarak panggangan atau kurangi bara agar bagian luar tidak gosong sebelum bagian dalam matang.';
    }
    if (seasonMode === 'rainy' && waterActivity > 0.85) {
      return '🌧️ AI Klimatologi: Kelembapan udara musim hujan tinggi (RH 90%) memperlambat penguapan! Naikkan intensitas bara atau dekatkan jarak panggangan agar aw turun ≤ 0.85.';
    }
    if (ambientWind > 5 && chamberTemp < 145) {
      return '💨 AI Konveksi: Angin kencang membuang kalor konveksi! Pasang pelindung angin atau tambah bara api agar suhu ruang panggang stabil (150–195°C).';
    }
    if (isPreserved) {
      return `✅ AI Optimal: Water activity mencapai ${waterActivity} (mikroba terhambat). Daya simpan meningkat hingga ${shelfLifeDays} hari meski di iklim tropis lembap!`;
    }
    return 'ℹ️ AI Monitor: Tingkatkan kalor radiasi atau kurangi jarak panggangan untuk menurunkan kadar air bebas (aw) hingga ≤ 0.85.';
  };

  return (
    <div className="space-y-6">
      {/* Banner Konteks */}
      <div className="bg-orange-50 border-2 border-orange-200 rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="bg-orange-500 text-white p-2.5 rounded-xl shrink-0 mt-0.5">
            <Flame size={24} />
          </div>
          <div>
            <h2 className="text-lg md:text-xl font-black text-orange-950">
              Tahap 3: Pemanggangan (Radiasi & Konveksi) sebagai Pengawetan Iklim
            </h2>
            <p className="text-sm text-orange-900 font-medium">
              Atur <strong>radiasi bara api, jarak panggangan, dan angin konveksi</strong> pada kondisi musim hujan/kemarau untuk menurunkan <strong>aktivitas air (a<sub>w</sub>)</strong> sehingga mikroba terhambat dan daya simpan panjang.
            </p>
          </div>
        </div>
        <span className="bg-orange-600 text-white text-xs font-extrabold px-3 py-1.5 rounded-xl shrink-0">
          Radiasi + Konveksi + AI
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Visualisasi Tungku Arang, Angin & Dashboard IoT/AI (7 Kolom) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="relative h-80 rounded-3xl border-4 border-slate-800 bg-gradient-to-b from-slate-800 via-slate-900 to-stone-950 p-5 flex flex-col justify-between overflow-hidden shadow-inner text-white">
            {/* Bar Atas: Sensor IoT Ruang Bakar & Cuaca */}
            <div className="flex flex-wrap items-center justify-between gap-2 z-10">
              <div className="bg-slate-950/80 border border-emerald-500/50 px-3 py-1.5 rounded-xl flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-xs font-mono font-bold text-emerald-300">
                  IoT Chamber: {chamberTemp}°C
                </span>
              </div>
              <div className="bg-slate-950/80 border border-sky-500/50 px-3 py-1.5 rounded-xl text-xs font-bold text-sky-300">
                {seasonMode === 'rainy' ? '🌧️ Musim Hujan (RH 90%)' : '☀️ Musim Kemarau (RH 60%)'}
              </div>
            </div>

            {/* Area Tengah: Angin Konveksi & Sate Bandeng di Atas Kisi */}
            <div className="relative flex-1 flex flex-col items-center justify-center">
              {/* Panah Angin Konveksi Melintas */}
              {ambientWind > 0.5 && (
                <div className="absolute inset-x-4 top-6 flex justify-between items-center pointer-events-none opacity-75">
                  <span className="text-xs font-bold text-sky-300 flex items-center gap-1 animate-pulse">
                    <Wind size={16} /> Konveksi Angin ({ambientWind} m/s) ➔➔
                  </span>
                </div>
              )}

              {/* Sate Bandeng (Posisi vertikal berubah sesuai grillDistance!) */}
              <div
                className="relative z-10 transition-all duration-300 flex flex-col items-center"
                style={{
                  transform: `translateY(${(grillDistance - 15) * 2.2}px)`
                }}
              >
                {/* Uap Air Keluar dari Adonan (Pengeringan) */}
                {chamberTemp > 95 && (
                  <div className="flex gap-4 mb-1">
                    <span className="text-xs text-sky-200/80 font-bold animate-bounce">♨️ H₂O</span>
                    <span className="text-xs text-sky-200/80 font-bold animate-bounce delay-150">♨️ H₂O</span>
                  </div>
                )}

                {/* Ilustrasi Sate Bandeng Terjepit Bambu */}
                <div
                  className={`w-56 h-12 rounded-full border-4 flex items-center justify-center shadow-lg transition-colors duration-500 ${
                    isBurned
                      ? 'bg-stone-900 border-stone-700'
                      : isPreserved
                      ? 'bg-amber-600 border-amber-400'
                      : 'bg-amber-300 border-amber-500'
                  }`}
                >
                  {/* Bilah Jepit Bambu */}
                  <div className="w-64 h-2 bg-yellow-200/90 rounded-full absolute shadow" />
                  <span className="relative z-10 text-[11px] font-black text-white drop-shadow">
                    {isBurned ? 'GOSONG!' : isPreserved ? 'MATANG & AWET' : 'PROSES PENGERINGAN'}
                  </span>
                </div>

                {/* Indikator Jarak */}
                <div className="text-[10px] font-mono text-amber-300 mt-1">
                  ↕ Jarak ke Bara: {grillDistance} cm
                </div>
              </div>
            </div>

            {/* Bagian Bawah: Gelombang Radiasi & Bara Arang */}
            <div className="relative flex flex-col items-center pt-2">
              {/* Gelombang Radiasi Kalor */}
              <div
                className="w-64 h-10 bg-gradient-to-t from-orange-500/60 to-transparent blur-md transition-all duration-300"
                style={{ opacity: charcoalHeat / 100 }}
              />
              {/* Tumpukan Bara Arang */}
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5, 6, 7].map((coal) => (
                  <div
                    key={coal}
                    className="w-8 h-6 rounded-lg border-2 border-red-900 transition-all duration-300"
                    style={{
                      backgroundColor: charcoalHeat > 60 ? '#EA580C' : '#7C2D12',
                      boxShadow: charcoalHeat > 50 ? `0 0 ${charcoalHeat / 5}px #F97316` : 'none'
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Kartu Metrik Ketahanan Pangan */}
          <div className="grid grid-cols-3 gap-3">
            <div className={`border-2 rounded-2xl p-3 text-center ${waterActivity <= 0.85 ? 'bg-emerald-50 border-emerald-400' : 'bg-amber-50 border-amber-300'}`}>
              <div className="text-xs font-bold text-slate-500">Water Activity (a<sub>w</sub>)</div>
              <div className={`text-xl font-black ${waterActivity <= 0.85 ? 'text-emerald-600' : 'text-amber-600'}`}>
                {waterActivity}
              </div>
              <div className="text-[11px] font-semibold text-slate-400">Kondisi Normal: ≤ 0.85</div>
            </div>
            <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-3 text-center">
              <div className="text-xs font-bold text-slate-500">Aktivitas Mikroba</div>
              <div className={`text-lg font-black ${waterActivity <= 0.85 ? 'text-emerald-600' : 'text-rose-600'}`}>
                {waterActivity <= 0.85 ? 'TERHAMBAT' : 'AKTIF'}
              </div>
              <div className="text-[11px] font-semibold text-slate-400">Bakteri & Kapang</div>
            </div>
            <div className="bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-3 text-center">
              <div className="text-xs font-bold text-slate-500">Daya Simpan Ruang</div>
              <div className="text-xl font-black text-indigo-600">{shelfLifeDays} Hari</div>
              <div className="text-[11px] font-semibold text-slate-400">Tanpa Pengawet Sintetis</div>
            </div>
          </div>
        </div>

        {/* Panel Kontrol Pemanggangan & Asisten AI (5 Kolom) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4 bg-slate-50 p-5 rounded-3xl border-2 border-slate-200">
          <div className="space-y-4">
            {/* Toggle Kondisi Iklim */}
            <div>
              <span className="block text-xs font-extrabold text-slate-500 uppercase mb-1.5">
                Simulasi Kondisi Iklim Produksi
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setSeasonMode('dry')}
                  className={`py-2 px-3 rounded-xl text-xs font-black border-2 transition-all cursor-pointer ${
                    seasonMode === 'dry'
                      ? 'bg-amber-500 text-white border-amber-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  ☀️ Kemarau (RH 60%)
                </button>
                <button
                  onClick={() => setSeasonMode('rainy')}
                  className={`py-2 px-3 rounded-xl text-xs font-black border-2 transition-all cursor-pointer ${
                    seasonMode === 'rainy'
                      ? 'bg-sky-600 text-white border-sky-700 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  🌧️ Hujan (RH 90%)
                </button>
              </div>
            </div>

            {/* Slider Intensitas Bara (Radiasi) */}
            <div>
              <div className="flex justify-between text-sm font-extrabold mb-1">
                <span className="text-slate-700">Intensitas Bara Arang (Radiasi)</span>
                <span className="text-orange-600">{charcoalHeat}%</span>
              </div>
              <input
                type="range"
                min="20"
                max="100"
                value={charcoalHeat}
                onChange={(e) => setCharcoalHeat(Number(e.target.value))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
            </div>

            {/* Slider Jarak Panggangan */}
            <div>
              <div className="flex justify-between text-sm font-extrabold mb-1">
                <span className="text-slate-700">Jarak Sate ke Bara</span>
                <span className="text-amber-600">{grillDistance} cm</span>
              </div>
              <input
                type="range"
                min="5"
                max="25"
                value={grillDistance}
                onChange={(e) => setGrillDistance(Number(e.target.value))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>

            {/* Slider Angin Konveksi */}
            <div>
              <div className="flex justify-between text-sm font-extrabold mb-1">
                <span className="text-slate-700">Kecepatan Angin (Konveksi)</span>
                <span className="text-sky-600">{ambientWind} m/s</span>
              </div>
              <input
                type="range"
                min="0"
                max="8"
                step="0.5"
                value={ambientWind}
                onChange={(e) => setAmbientWind(Number(e.target.value))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-500"
              />
            </div>

            {/* Kotak Asisten AI (TTD) */}
            <div className="bg-indigo-950 text-indigo-100 p-3.5 rounded-2xl border-2 border-indigo-500 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-black text-amber-300">
                <Sparkles size={15} /> AI Process Optimizer (TTD)
              </div>
              <p className="text-xs leading-relaxed font-medium">
                {getAIRecommendation()}
              </p>
            </div>
          </div>

          <button
            onClick={onNext}
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-2xl border-b-4 border-emerald-800 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 shadow cursor-pointer"
          >
            Lanjut ke Tahap 4: Daun Pisang & Cloud <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * TAHAP 4: KEMASAN DAUN PISANG & DISTRIBUSI DIGITAL (FISIKA + KETAPANG + TTD)
 * ============================================================================ */
const Stage4PackagingDistribution = ({ onRestart }) => {
  const [leafLayers, setLeafLayers] = useState(2); // 0 (Tanpa daun), 1, 2, 3 lapis daun pisang
  const [vacuumSeal, setVacuumSeal] = useState(true); // Kemasan vakum sekunder untuk pengiriman jauh
  const [cloudTracking, setCloudTracking] = useState(true); // Cloud & E-Commerce
  const [selectedCity, setSelectedCity] = useState('Surabaya');

  const destinations = {
    Jakarta: { distance: 95, hours: 3, humidityRisk: 'Sedang' },
    Bandung: { distance: 230, hours: 6, humidityRisk: 'Tinggi (Sejuk/Lembap)' },
    Surabaya: { distance: 850, hours: 24, humidityRisk: 'Tinggi (Pesisir Panas)' },
    Makassar: { distance: 1650, hours: 48, humidityRisk: 'Sangat Tinggi' }
  };

  // Fisika Kalor Laten & Konveksi Uap Air:
  // Daun pisang memiliki lapisan lilin alami yang menahan pelepasan kalor laten & mengendalikan konveksi uap air
  const vaporRetention = leafLayers === 0 ? 15 : Math.min(95, 45 + leafLayers * 17);
  const textureQuality =
    leafLayers === 0
      ? 'Kering & Keras (Uap Lepas Cepat)'
      : leafLayers >= 2
      ? 'Empuk & Lembap Terkendali'
      : 'Cukup Lembut';

  // Ketahanan Pangan & Jangkauan Distribusi Digital
  const maxSafeHours = (leafLayers * 10 + (vacuumSeal ? 36 : 8));
  const currentDest = destinations[selectedCity];
  const deliverySuccess = maxSafeHours >= currentDest.hours && leafLayers >= 1;

  return (
    <div className="space-y-6">
      {/* Banner Konteks */}
      <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="bg-emerald-600 text-white p-2.5 rounded-xl shrink-0 mt-0.5">
            <Leaf size={24} />
          </div>
          <div>
            <h2 className="text-lg md:text-xl font-black text-emerald-950">
              Tahap 4: Kemasan Daun Pisang (Kalor Laten) & Distribusi Cloud/E-Commerce
            </h2>
            <p className="text-sm text-emerald-900 font-medium">
              Atur lapisan pembungkus <strong>daun pisang</strong> untuk mengendalikan <strong>konveksi uap air & pelepasan kalor laten</strong>, lalu uji pengiriman nasional berbasis <strong>Cloud & E-Commerce</strong>.
            </p>
          </div>
        </div>
        <span className="bg-emerald-700 text-white text-xs font-extrabold px-3 py-1.5 rounded-xl shrink-0">
          Kalor Laten + Cloud TTD
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Visualisasi Kemasan & Peta Rantai Pasok Digital (7 Kolom) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* Box Visualisasi Kemasan Daun Pisang */}
          <div className="relative h-48 rounded-3xl border-4 border-emerald-300 bg-gradient-to-r from-emerald-100 via-lime-50 to-teal-100 p-5 flex items-center justify-between overflow-hidden">
            <div className="space-y-1.5 z-10 max-w-xs">
              <span className="bg-emerald-700 text-white text-[11px] font-black px-2.5 py-0.5 rounded-full">
                Teknologi Pengemasan Tradisional
              </span>
              <h3 className="text-lg font-black text-emerald-950">
                {leafLayers === 0 ? 'Tanpa Daun Pisang' : `${leafLayers} Lapis Daun Pisang`}
              </h3>
              <p className="text-xs font-semibold text-emerald-800">
                Lapisan lilin alami daun pisang menahan laju konveksi uap air dan mengatur pelepasan kalor laten pasca-pemanggangan.
              </p>
            </div>

            {/* Ilustrasi Visual Lapisan Daun Pisang */}
            <div className="relative w-44 h-32 flex items-center justify-center">
              {/* Lapisan Daun Pisang (Bertumpuk sesuai leafLayers) */}
              {Array.from({ length: leafLayers }).map((_, idx) => (
                <div
                  key={idx}
                  className="absolute rounded-3xl border-4 border-emerald-700 bg-emerald-500/80 transition-all duration-300 shadow"
                  style={{
                    width: `${110 + idx * 18}px`,
                    height: `${56 + idx * 14}px`,
                    transform: `rotate(${(idx - 1) * 6}deg)`
                  }}
                />
              ))}

              {/* Inti Sate Bandeng */}
              <div className="relative z-10 w-28 h-11 bg-amber-600 border-2 border-amber-900 rounded-full flex items-center justify-center text-white text-xs font-black shadow-md">
                Sate Bandeng
              </div>

              {/* Indikator Uap Terperangkap vs Lepas */}
              <div className="absolute -top-2 inset-x-0 flex justify-center">
                {leafLayers === 0 ? (
                  <span className="bg-rose-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full animate-bounce">
                    💨 Uap Laten Lepas Bebas!
                  </span>
                ) : (
                  <span className="bg-emerald-900 text-emerald-200 text-[10px] font-black px-2 py-0.5 rounded-full">
                    ♨️ Uap Terperangkap ({vaporRetention}%)
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Box Visualisasi Peta Jaringan E-Commerce & Cloud Logistics */}
          <div className="relative rounded-3xl border-4 border-indigo-300 bg-slate-900 text-white p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Globe className="text-sky-400" size={20} />
                <span className="font-black text-sm">
                  Jaringan Distribusi E-Commerce & Cloud Traceability
                </span>
              </div>
              <span
                className={`text-[11px] font-black px-2.5 py-0.5 rounded-full ${
                  cloudTracking ? 'bg-emerald-500 text-slate-950' : 'bg-slate-700 text-slate-300'
                }`}
              >
                {cloudTracking ? 'CLOUD SYNC ACTIVE' : 'OFFLINE'}
              </span>
            </div>

            {/* Jalur Pengiriman Visual dari Serang (Banten) ke Kota Tujuan */}
            <div className="bg-slate-800/90 rounded-2xl p-4 border border-slate-700">
              <div className="flex items-center justify-between text-xs font-extrabold mb-3">
                <div className="flex flex-col items-start">
                  <span className="text-amber-400">📍 ASAL PRODUKSI</span>
                  <span className="text-sm font-black">Serang, Banten</span>
                </div>
                <div className="flex-1 mx-4 flex flex-col items-center">
                  <span className="text-[11px] text-sky-300 font-mono mb-1">
                    {currentDest.distance} km • Estimasi {currentDest.hours} jam
                  </span>
                  <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        deliverySuccess ? 'bg-emerald-400 w-full' : 'bg-rose-500 w-1/2'
                      }`}
                    />
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-emerald-400">🎯 TUJUAN PASAR</span>
                  <span className="text-sm font-black">{selectedCity}</span>
                </div>
              </div>

              {/* Status Kualitas Pengiriman */}
              <div
                className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 ${
                  deliverySuccess
                    ? 'bg-emerald-500/20 border border-emerald-400 text-emerald-200'
                    : 'bg-rose-500/20 border border-rose-400 text-rose-200'
                }`}
              >
                {deliverySuccess ? <CheckCircle2 size={18} className="shrink-0 text-emerald-400" /> : <AlertTriangle size={18} className="shrink-0 text-rose-400" />}
                <span>
                  {deliverySuccess
                    ? `Sukses! Kombinasi ${leafLayers} lapis daun pisang ${
                        vacuumSeal ? '+ kemasan vakum' : ''
                      } menjaga ketahanan pangan hingga tiba di ${selectedCity}.`
                    : `Risiko Penurunan Mutu! Waktu tempuh ${currentDest.hours} jam melebihi batas tahan kemasan (${maxSafeHours} jam). Tambahkan lapis daun pisang atau aktifkan kemasan vakum!`}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Panel Kontrol Kemasan & Digital Marketing (5 Kolom) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4 bg-slate-50 p-5 rounded-3xl border-2 border-slate-200">
          <div className="space-y-4">
            <h3 className="font-black text-slate-800 text-base flex items-center gap-2">
              <Package className="text-emerald-600" size={20} /> Konfigurasi Kemasan & Pasar Digital
            </h3>

            {/* Kontrol Lapisan Daun Pisang */}
            <div>
              <div className="flex justify-between text-sm font-extrabold mb-1">
                <span className="text-slate-700">Lapisan Daun Pisang</span>
                <span className="text-emerald-600">{leafLayers} Lapis</span>
              </div>
              <input
                type="range"
                min="0"
                max="3"
                step="1"
                value={leafLayers}
                onChange={(e) => setLeafLayers(Number(e.target.value))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="text-xs font-bold text-slate-500 mt-1">
                Tekstur Produk: <span className="text-slate-800">{textureQuality}</span>
              </div>
            </div>

            {/* Toggle Kemasan Vakum */}
            <div className="flex items-center justify-between bg-white p-3 rounded-2xl border-2 border-slate-200">
              <div>
                <div className="text-xs font-black text-slate-800">Kemasan Vakum Sekunder</div>
                <div className="text-[11px] text-slate-500 font-medium">Menghambat oksidasi & kontaminasi</div>
              </div>
              <button
                onClick={() => setVacuumSeal(!vacuumSeal)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black transition-colors cursor-pointer ${
                  vacuumSeal ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'
                }`}
              >
                {vacuumSeal ? 'AKTIF' : 'NONAKTIF'}
              </button>
            </div>

            {/* Pilih Kota Tujuan E-Commerce */}
            <div>
              <span className="block text-xs font-extrabold text-slate-600 mb-1.5">
                Pilih Kota Tujuan Pemesanan E-Commerce:
              </span>
              <div className="grid grid-cols-2 gap-2">
                {Object.keys(destinations).map((city) => (
                  <button
                    key={city}
                    onClick={() => setSelectedCity(city)}
                    className={`py-2 px-3 rounded-xl text-xs font-black border-2 transition-all cursor-pointer ${
                      selectedCity === city
                        ? 'bg-indigo-600 text-white border-indigo-800 shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    {city} ({destinations[city].hours}j)
                  </button>
                ))}
              </div>
            </div>

            {/* Toggle Cloud & QR Traceability */}
            <div className="flex items-center justify-between bg-indigo-50 p-3 rounded-2xl border-2 border-indigo-200">
              <div>
                <div className="text-xs font-black text-indigo-950">QR Cloud & Digital Marketing</div>
                <div className="text-[11px] text-indigo-700 font-medium">Pelacakan batch produksi & toko daring</div>
              </div>
              <button
                onClick={() => setCloudTracking(!cloudTracking)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black transition-colors cursor-pointer ${
                  cloudTracking ? 'bg-indigo-600 text-white' : 'bg-slate-300 text-slate-700'
                }`}
              >
                {cloudTracking ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>

          <button
            onClick={onRestart}
            className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-white font-black rounded-2xl border-b-4 border-amber-700 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 shadow cursor-pointer"
          >
            <RefreshCw size={18} /> Kembali ke Orientasi Awal
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
