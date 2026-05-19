import { useState } from 'react';

// ==========================================
// DICTIONARY MULTI-BAHASA
// ==========================================
const LOCALIZATION = {
  ID: {
    navStore: "RAYMELION", navProfile: "Profil Gamer", navSettings: "Konfigurasi Sistem",
    catalogTitle: "Katalog Utama", btnDetail: "Detail Berkas", memberType: "Ksatria Raymelion Elit",
    backToStore: "Kembali ke Toko", ownedTitle: "Koleksi Game (Library)", wishlistTitle: "Game Impian (Wishlist)",
    levelLabel: "Level Akun", specTitle: "Spesifikasi Sistem Minimum", buyBtn: "Beli Lisensi Penuh",
    searchPlaceholder: "Cari judul game...", checkoutTitle: "Penyelesaian Transaksi",
    paymentMethod: "Metode Pembayaran", orderSummary: "Ringkasan Pesanan", payNow: "Konfirmasi & Bayar",
    successBuy: "Transaksi Berhasil! Game ditambahkan ke Library.", editProfile: "Ubah Nama", saveProfile: "Simpan",
    heroTrend: "TREND #1", freePlay: "Free to Play", inLibrary: "✓ TERSEDIA DI LIBRARY",
    noWishlist: "Belum ada game yang kamu sukai.", removeWishlist: "HAPUS", permanentLicense: "Lisensi Permanen",
    totalGames: "Total Game", assetValue: "Nilai Aset Akun", backToDetail: "← Kembali ke Detail",
    processingPayment: "Memproses Transaksi...", systemLang: "Bahasa Tampilan", security2FA: "Keamanan 2FA",
    testUI: "Tes Pop-up UI", testNotif: "TES NOTIFIKASI", active: "AKTIF", inactive: "NONAKTIF",
    logoutBtn: "Log Out Akun", footerSub: "Dibuat khusus untuk Penilaian Praktikum Pengembangan Web.",
    systemConfig: "⚙️ Konfigurasi Sistem", enterSystem: "MASUK KE SISTEM", gamerIdentity: "Identitas Gamer",
    mockPassword: "Kata Sandi (Mockup)", loginPortal: "Portal Ksatria Elit",
  },
  EN: {
    navStore: "RAYMELION", navProfile: "Gamer Profile", navSettings: "System Settings",
    catalogTitle: "Main Catalog", btnDetail: "View Dossier", memberType: "Elite Raymelion Knight",
    backToStore: "Back to Shop", ownedTitle: "Game Vault (Library)", wishlistTitle: "Dream Games (Wishlist)",
    levelLabel: "Account Level", specTitle: "Minimum System Specs", buyBtn: "Purchase License",
    searchPlaceholder: "Search for a game...", checkoutTitle: "Checkout Securely",
    paymentMethod: "Payment Method", orderSummary: "Order Summary", payNow: "Confirm & Pay",
    successBuy: "Transaction Success! Game added to Vault.", editProfile: "Edit Name", saveProfile: "Save",
    heroTrend: "TREND #1", freePlay: "Free to Play", inLibrary: "✓ IN YOUR LIBRARY",
    noWishlist: "No games in your wishlist yet.", removeWishlist: "REMOVE", permanentLicense: "Permanent License",
    totalGames: "Total Games", assetValue: "Account Asset Value", backToDetail: "← Back to Detail",
    processingPayment: "Processing...", systemLang: "Display Language", security2FA: "2FA Security",
    testUI: "Test UI Popup", testNotif: "TEST NOTIFICATION", active: "ACTIVE", inactive: "INACTIVE",
    logoutBtn: "Log Out Account", footerSub: "Built exclusively for Web Development Practicum Assessment.",
    systemConfig: "⚙️ System Configuration", enterSystem: "ENTER SYSTEM", gamerIdentity: "Gamer Identity",
    mockPassword: "Password (Mockup)", loginPortal: "Elite Knight Portal",
  }
};

// ==========================================
// DATA UTAMA GAMING
// ==========================================
const GAMES_DATA = [
  {
    id: 1, title: "Elden Ring: Shadow of the Erdtree", genre: "RPG", price: 599000, rating: 4.9,
    image: "/images/elden-ring.png",
    backupImage: "https://images.unsplash.com/photo-1651079914441-26df45677a28?q=80&w=1200",
    featured: true, release: "2024", developer: "FromSoftware",
    os: "Windows 10/11", processor: "Intel Core i5-8400", memory: "12 GB RAM", graphics: "NVIDIA GTX 1060 3GB",
    desc: "Bangkitlah, Terbakar, dan dipandu oleh anugerah untuk mengayunkan kekuatan Elden Ring menjadi Elden Lord di Lands Between."
  },
  {
    id: 2, title: "Resident Evil 4 Remake", genre: "Action", price: 830000, rating: 4.8,
    image: "/images/re4.png",
    backupImage: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600",
    featured: false, release: "2023", developer: "CAPCOM",
    os: "Windows 10", processor: "AMD Ryzen 3 1200", memory: "8 GB RAM", graphics: "Radeon RX 560",
    desc: "Kelangsungan hidup hanyalah sebuah permulaan. Leon S. Kennedy ditugaskan menyelamatkan putri presiden di desa Eropa."
  },
  {
    id: 3, title: "Hades II", genre: "RPG", price: 249999, rating: 4.9,
    image: "/images/hades2.png",
    backupImage: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600",
    featured: false, release: "2024", developer: "Supergiant",
    os: "Windows 10", processor: "Dual Core 2.4 GHz", memory: "8 GB RAM", graphics: "GeForce GTX 950",
    desc: "Lawan sang Waktu dalam game rogue-like dungeon crawler yang menantang. Gunakan sihir hitam dunia bawah."
  },
  {
    id: 4, title: "Valorant", genre: "FPS", price: 0, rating: 4.7,
    image: "/images/valorant.png",
    backupImage: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600",
    featured: false, release: "2020", developer: "Riot Games",
    os: "Windows 10/11", processor: "Intel Core i3-4150", memory: "4 GB RAM", graphics: "GeForce GT 730",
    desc: "Game penembak taktis berbasis karakter 5v5 yang memadukan permainan tembak-menembak tajam tingkat tinggi."
  },
  {
    id: 5, title: "Cyberpunk 2077", genre: "Action", price: 699000, rating: 4.7,
    image: "/images/cyberpunk.png",
    backupImage: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=600",
    featured: false, release: "2023", developer: "CD PROJEKT",
    os: "Windows 10", processor: "Core i7-6700", memory: "12 GB RAM", graphics: "GeForce GTX 1060",
    desc: "Kisah petualangan aksi open-world distopia yang berlatar di Night City yang penuh neon dan bahaya."
  },
  {
    id: 6, title: "God of War Ragnarok", genre: "Action", price: 879000, rating: 4.9,
    image: "/images/god.png",
    backupImage: "https://images.unsplash.com/photo-1632261727216-b00e31375990?q=80&w=600",
    featured: false, release: "2022", developer: "Santa Monica",
    os: "Windows 10", processor: "Core i5-4670K", memory: "8 GB RAM", graphics: "GeForce GTX 1060",
    desc: "Kratos dan Atreus harus melakukan perjalanan ke masing-masing Nine Realms untuk mencari jawaban."
  },
  {
    id: 7, title: "Spider-Man 2", genre: "Action", price: 1029000, rating: 4.8,
    image: "/images/spider2.png",
    backupImage: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?q=80&w=600",
    featured: false, release: "2023", developer: "Insomniac Games",
    os: "Windows 10", processor: "Core i7-8700K", memory: "16 GB RAM", graphics: "GeForce RTX 2070",
    desc: "Peter Parker & Miles Morales kembali untuk petualangan baru melawan ancaman Venom di New York."
  },
  {
    id: 8, title: "Red Dead Redemption 2", genre: "Action", price: 799000, rating: 4.9,
    image: "/images/red2.png",
    backupImage: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=600",
    featured: false, release: "2019", developer: "Rockstar Games",
    os: "Windows 10", processor: "Core i5-2500K", memory: "8 GB RAM", graphics: "GeForce GTX 770",
    desc: "Kisah epik tentang kehormatan dan kesetiaan di ambang era modern Amerika yang tak terlupakan."
  }
];

// ==========================================
// HELPER FUNCTIONS
// ==========================================
const formatRp = (angka) =>
  angka === 0
    ? null
    : new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(angka);

const StarRating = ({ rating }) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <span key={i} className={`text-xs ${i < full ? 'text-yellow-400' : (i === full && half ? 'text-yellow-400/60' : 'text-zinc-700')}`}>★</span>
      ))}
      <span className="text-[10px] text-zinc-400 font-mono ml-1">{rating}</span>
    </div>
  );
};

const GameImage = ({ src, fallback, alt, className }) => (
  <img
    src={src}
    alt={alt}
    onError={(e) => { e.target.onerror = null; e.target.src = fallback; }}
    className={className}
  />
);

// ==========================================
// MAIN APP
// ==========================================
export default function App() {
  const [lang, setLang] = useState("ID");
  const [activePage, setActivePage] = useState("Login");
  const [selectedGame, setSelectedGame] = useState(null);
  const [myLibrary, setMyLibrary] = useState([4]);
  const [wishlist, setWishlist] = useState([]);

  const [username, setUsername] = useState("Meey");
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [paymentMethod, setPaymentMethod] = useState("QRIS");

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "" });
  const [isProcessing, setIsProcessing] = useState(false);
  const [is2FAEnabled, setIs2FAEnabled] = useState(true);

  const t = LOCALIZATION[lang];
  const featuredGame = GAMES_DATA.find((g) => g.featured);

  const userLevel = Math.max(1, myLibrary.length * 8);
  const levelProgress = Math.min(100, (userLevel % 10) * 10 + 20);
  const totalAssetValue = myLibrary.reduce((total, id) => {
    const g = GAMES_DATA.find((x) => x.id === id);
    return total + (g ? g.price : 0);
  }, 0);

  const taxPPN = selectedGame ? selectedGame.price * 0.11 : 0;
  let adminFee = 0, adminLabel = "";
  if (paymentMethod === "CC") { adminFee = selectedGame ? selectedGame.price * 0.02 : 0; adminLabel = "Biaya Layanan Kartu (2%)"; }
  else if (paymentMethod === "QRIS") { adminFee = 1000; adminLabel = "Biaya Transaksi QRIS"; }
  else if (paymentMethod === "VA") { adminFee = 2500; adminLabel = "Biaya Virtual Account"; }
  const totalPayment = selectedGame ? selectedGame.price + taxPPN + adminFee : 0;

  const filteredGames = GAMES_DATA.filter(
    (g) => (activeTab === "All" || g.genre === activeTab) && g.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const showToast = (msg) => {
    setToast({ show: true, message: msg });
    setTimeout(() => setToast({ show: false, message: "" }), 3500);
  };

  const handleWishlist = (e, gameId) => {
    e.stopPropagation();
    if (wishlist.includes(gameId)) {
      setWishlist(wishlist.filter((id) => id !== gameId));
      showToast("Dihapus dari Wishlist");
    } else {
      setWishlist([...wishlist, gameId]);
      showToast("Ditambahkan ke Wishlist ❤️");
    }
  };

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setMyLibrary([...myLibrary, selectedGame.id]);
      setIsProcessing(false);
      showToast(t.successBuy);
      setActivePage("Profil Saya");
    }, 1800);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setActivePage("Store");
    showToast(`Selamat datang kembali, Ksatria ${username}! ⚔️`);
  };

  const handleLogout = () => {
    setActivePage("Login");
    setIsProfileOpen(false);
  };

  const goTo = (page) => { setActivePage(page); setIsProfileOpen(false); };

  // ========================================================
  // LOGIN SCREEN
  // ========================================================
  if (activePage === "Login") {
    return (
      <div className="bg-zinc-950 min-h-screen text-white flex items-center justify-center font-sans selection:bg-yellow-400 selection:text-black relative overflow-hidden">
        {/* Decorative BG */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(234,179,8,0.12)_0%,_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(234,179,8,0.06)_0%,_transparent_60%)]" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-yellow-400/40 to-transparent" />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        />

        <div className="relative z-10 w-[90%] max-w-md">
          {/* Logo area */}
          <div className="text-center mb-8">
            <h1 className="text-5xl font-black italic tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500">
              RAYMELION
            </h1>
            <div className="flex items-center justify-center gap-3 mt-3">
              <div className="h-px w-12 bg-yellow-400/30" />
              <p className="text-[10px] text-zinc-500 font-mono tracking-[0.25em] uppercase">{t.loginPortal}</p>
              <div className="h-px w-12 bg-yellow-400/30" />
            </div>
          </div>

          {/* Card */}
          <div className="bg-[#0d0d12] border border-zinc-800/80 rounded-2xl p-8 shadow-[0_0_60px_rgba(0,0,0,0.9)]">
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest block">{t.gamerIdentity}</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  placeholder="Masukkan nama / nickname..."
                  className="w-full bg-zinc-900/80 border border-zinc-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400/50 transition-all text-sm font-semibold placeholder:text-zinc-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest block">{t.mockPassword}</label>
                <input
                  type="password"
                  defaultValue="password123"
                  readOnly
                  className="w-full bg-zinc-900/40 border border-zinc-800 text-zinc-600 px-4 py-3 rounded-xl text-sm cursor-not-allowed outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3.5 bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-black text-sm uppercase tracking-widest rounded-xl hover:from-yellow-300 hover:to-amber-400 active:scale-95 transition-all shadow-[0_0_24px_rgba(234,179,8,0.25)]"
              >
                {t.enterSystem}
              </button>
            </form>

            <p className="text-[10px] text-zinc-600 text-center mt-6 font-mono">© 2026 RAYMELION NETWORK.</p>
          </div>
        </div>
      </div>
    );
  }

  // ========================================================
  // MAIN LAYOUT
  // ========================================================
  return (
    <div className="bg-zinc-950 min-h-screen text-white font-sans selection:bg-yellow-400 selection:text-black flex flex-col antialiased relative">

      {/* TOAST */}
      <div className={`fixed top-5 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 px-5 py-3 rounded-full bg-zinc-900/90 border border-emerald-500/40 backdrop-blur-md shadow-2xl transition-all duration-500 ${toast.show ? 'translate-y-0 opacity-100' : '-translate-y-16 opacity-0 pointer-events-none'}`}>
        <span className="flex items-center justify-center w-5 h-5 bg-emerald-500 rounded-full text-black font-black text-[10px] flex-shrink-0">✓</span>
        <p className="text-emerald-400 font-semibold text-xs tracking-wide whitespace-nowrap">{toast.message}</p>
      </div>

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-5 sm:px-10 py-4 bg-black/70 backdrop-blur-xl border-b border-yellow-400/20 sticky top-0 z-50">
        <button onClick={() => goTo("Store")} className="text-2xl sm:text-3xl font-black italic tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-500 select-none hover:opacity-80 transition-opacity">
          {t.navStore}
        </button>

        <div className="flex items-center gap-3">
          {/* Genre Quick Filter (desktop only) */}
          <div className="hidden lg:flex gap-1">
            {["Action", "RPG", "FPS"].map((genre) => (
              <button key={genre} onClick={() => { goTo("Store"); setActiveTab(genre); }} className="px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-zinc-400 hover:text-yellow-400 transition-colors">
                {genre}
              </button>
            ))}
          </div>

          {/* Profile Button */}
          <div className="relative">
            <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="flex items-center gap-2.5 bg-zinc-900 px-3 py-1.5 rounded-full border border-zinc-800 hover:border-yellow-400/50 transition-all">
              <span className="font-bold text-[11px] text-zinc-300 uppercase tracking-widest hidden md:block">{username}</span>
              <img src={`https://api.dicebear.com/8.x/miniavs/svg?seed=${username}&backgroundColor=facc15`} alt="Avatar" className="w-8 h-8 rounded-full border-2 border-yellow-400/60 object-cover" />
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-52 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl z-50 overflow-hidden">
                <div className="px-4 py-3 border-b border-zinc-800 bg-black/40">
                  <p className="text-[9px] text-zinc-600 font-bold uppercase tracking-wider">Logged in as</p>
                  <p className="font-black text-xs text-yellow-400 truncate mt-0.5">{username}</p>
                </div>
                <div className="py-1">
                  {[
                    { label: `👤 ${t.navProfile}`, page: "Profil Saya" },
                    { label: `⚙️ ${t.navSettings}`, page: "Pengaturan" },
                  ].map((item) => (
                    <button key={item.page} onClick={() => goTo(item.page)} className="w-full text-left px-4 py-2.5 hover:bg-yellow-400/10 text-zinc-300 hover:text-yellow-300 text-xs font-bold uppercase tracking-wider transition-colors">
                      {item.label}
                    </button>
                  ))}
                  <button onClick={handleLogout} className="w-full text-left px-4 py-2.5 hover:bg-red-500/10 text-red-400 hover:text-red-300 text-xs font-bold uppercase tracking-wider transition-colors border-t border-zinc-800">
                    🚪 Log Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="flex-grow px-4 sm:px-8 py-8 max-w-7xl mx-auto w-full space-y-10">

        {/* ==================== STORE PAGE ==================== */}
        {activePage === "Store" && (
          <div className="space-y-12">

            {/* HERO FEATURED */}
            {featuredGame && (
              <section className="relative rounded-3xl overflow-hidden min-h-[360px] flex items-end group border border-zinc-800/60 shadow-2xl">
                {/* Image */}
                <GameImage
                  src={featuredGame.image}
                  fallback={featuredGame.backupImage}
                  alt={featuredGame.title}
                  className="absolute inset-0 w-full h-full object-cover object-center opacity-50 group-hover:opacity-60 group-hover:scale-105 transition-all duration-1000 ease-out"
                />

                {/* Multi-layer overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-zinc-950/10" />
                <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/90 via-zinc-950/40 to-transparent" />

                {/* Decorative corner accent */}
                <div className="absolute top-5 right-5 w-16 h-16 border-t border-r border-yellow-400/30 rounded-tr-xl" />
                <div className="absolute bottom-5 left-5 w-16 h-16 border-b border-l border-yellow-400/30 rounded-bl-xl" />

                {/* Content */}
                <div className="relative z-10 p-7 sm:p-12 w-full">
                  <div className="max-w-xl space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="bg-yellow-400 text-black text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-md">
                        {t.heroTrend}
                      </span>
                      <span className="text-[10px] text-zinc-400 font-mono uppercase tracking-widest">
                        {featuredGame.developer} • {featuredGame.release}
                      </span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase italic leading-none">
                      {featuredGame.title}
                    </h1>

                    <StarRating rating={featuredGame.rating} />

                    <p className="text-sm text-zinc-400 leading-relaxed max-w-md">
                      {featuredGame.desc}
                    </p>

                    <div className="flex items-center gap-4 pt-2">
                      <button
                        onClick={() => { setSelectedGame(featuredGame); setActivePage("Detail"); }}
                        className="px-7 py-3 bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-black text-xs uppercase tracking-widest rounded-xl hover:from-yellow-300 hover:to-amber-400 active:scale-95 transition-all shadow-[0_0_20px_rgba(234,179,8,0.3)]"
                      >
                        {t.btnDetail}
                      </button>
                      <div>
                        <p className="text-[9px] text-zinc-500 uppercase tracking-widest">Harga</p>
                        <p className="text-xl font-black text-yellow-400 font-mono">{formatRp(featuredGame.price)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* CATALOG */}
            <section className="space-y-6">
              {/* Header + Controls */}
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 pb-4 border-b border-zinc-800">
                <h2 className="text-xl sm:text-2xl font-black tracking-wider text-white uppercase flex items-center gap-3">
                  <span className="text-yellow-400">⚡</span> {t.catalogTitle}
                  <span className="text-sm font-mono text-zinc-600">({filteredGames.length})</span>
                </h2>

                <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-3">
                  {/* Search */}
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-sm">🔍</span>
                    <input
                      type="text"
                      placeholder={t.searchPlaceholder}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full sm:w-56 bg-zinc-900 border border-zinc-800 text-sm text-white pl-9 pr-4 py-2.5 rounded-xl focus:border-yellow-400/60 outline-none transition-colors placeholder:text-zinc-600"
                    />
                  </div>

                  {/* Genre Tabs */}
                  <div className="flex gap-2">
                    {["All", "Action", "RPG", "FPS"].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2.5 rounded-xl text-xs uppercase font-black tracking-wider transition-all ${activeTab === tab ? 'bg-yellow-400 text-black shadow-[0_0_12px_rgba(234,179,8,0.3)]' : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800 hover:border-zinc-700'}`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Grid */}
              {filteredGames.length === 0 ? (
                <div className="text-center py-20 text-zinc-600">
                  <p className="text-4xl mb-3">🎮</p>
                  <p className="font-bold uppercase tracking-widest text-sm">Tidak ada game ditemukan</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {filteredGames.map((game) => (
                    <div
                      key={game.id}
                      onClick={() => { setSelectedGame(game); setActivePage("Detail"); }}
                      className="bg-[#0d0d12] rounded-2xl overflow-hidden border border-zinc-900 hover:border-yellow-400/40 transition-all duration-300 flex flex-col group shadow-xl cursor-pointer hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
                    >
                      {/* Thumbnail */}
                      <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
                        <GameImage
                          src={game.image}
                          fallback={game.backupImage}
                          alt={game.title}
                          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-out"
                        />

                        {/* Wishlist Button */}
                        <button
                          onClick={(e) => handleWishlist(e, game.id)}
                          className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-black/60 backdrop-blur-sm border border-zinc-700/50 hover:border-red-400/50 transition-all z-10 text-sm"
                          title="Tambah ke Wishlist"
                        >
                          {wishlist.includes(game.id) ? "❤️" : "🤍"}
                        </button>

                        {/* Genre Badge */}
                        <span className="absolute bottom-2.5 left-2.5 bg-black/80 backdrop-blur-sm text-zinc-300 text-[9px] font-black px-2 py-1 rounded border border-zinc-700/50 uppercase tracking-widest">
                          {game.genre}
                        </span>

                        {/* In Library badge */}
                        {myLibrary.includes(game.id) && (
                          <div className="absolute top-2.5 left-2.5 bg-emerald-500/90 text-white text-[9px] font-black px-2 py-1 rounded uppercase tracking-wider">
                            ✓ Library
                          </div>
                        )}
                      </div>

                      {/* Card Body */}
                      <div className="p-4 flex-grow flex flex-col justify-between gap-3">
                        <div>
                          <h3 className="font-black text-sm text-white group-hover:text-yellow-400 line-clamp-1 uppercase transition-colors leading-tight">
                            {game.title}
                          </h3>
                          <p className="text-[10px] text-zinc-500 mt-0.5 font-mono">{game.developer}</p>
                          <div className="mt-2">
                            <StarRating rating={game.rating} />
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-zinc-800/80">
                          {game.price === 0 ? (
                            <span className="font-black text-emerald-400 text-xs uppercase tracking-wider">{t.freePlay}</span>
                          ) : (
                            <span className="font-black text-yellow-400 text-sm font-mono">{formatRp(game.price)}</span>
                          )}
                          <span className="text-[9px] uppercase font-black text-zinc-500 group-hover:text-yellow-400 transition-colors tracking-wider">
                            {t.btnDetail} →
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {/* ==================== DETAIL PAGE ==================== */}
        {activePage === "Detail" && selectedGame && (
          <section className="bg-[#0d0d12] rounded-3xl border border-zinc-800/60 overflow-hidden shadow-2xl relative">
            {/* Back Button */}
            <button
              onClick={() => setActivePage("Store")}
              className="absolute top-5 left-5 z-30 px-4 py-2 bg-black/80 backdrop-blur-md hover:bg-yellow-400 hover:text-black text-[10px] font-black uppercase tracking-widest rounded-xl border border-zinc-700 transition-all"
            >
              ← {t.backToStore}
            </button>

            {/* Hero Image */}
            <div className="h-56 sm:h-[380px] w-full relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d12] via-[#0d0d12]/30 to-transparent z-10" />
              <GameImage
                src={selectedGame.image}
                fallback={selectedGame.backupImage}
                alt={selectedGame.title}
                className="w-full h-full object-cover opacity-60"
              />
              {/* Corner decor */}
              <div className="absolute top-5 right-5 w-12 h-12 border-t border-r border-yellow-400/30 z-20" />
            </div>

            {/* Content */}
            <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-3 gap-8 relative -mt-20 z-20">
              {/* Left: Info */}
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{selectedGame.genre}</span>
                  <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase italic mt-1 leading-none">
                    {selectedGame.title}
                  </h2>
                  <div className="flex items-center gap-4 mt-3">
                    <StarRating rating={selectedGame.rating} />
                    <span className="text-[10px] text-zinc-500 font-mono uppercase">{selectedGame.developer} • {selectedGame.release}</span>
                  </div>
                </div>

                <div className="bg-black/40 p-5 rounded-2xl border border-zinc-800/60 text-zinc-300 text-sm leading-relaxed">
                  {selectedGame.desc}
                </div>

                {/* Specs */}
                <div className="bg-black/20 p-5 rounded-2xl border border-zinc-800/60">
                  <h4 className="text-[10px] uppercase font-black text-zinc-400 tracking-widest mb-4 flex items-center gap-2">
                    <span className="text-yellow-400">🖥️</span> {t.specTitle}
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    {[
                      { label: "OS", val: selectedGame.os },
                      { label: "Processor", val: selectedGame.processor },
                      { label: "Memory", val: selectedGame.memory },
                      { label: "Graphics", val: selectedGame.graphics },
                    ].map((spec) => (
                      <div key={spec.label} className="bg-zinc-900/40 p-3 rounded-xl border border-zinc-800/40">
                        <span className="text-zinc-500 block mb-1 text-[9px] uppercase tracking-widest">{spec.label}</span>
                        <span className="text-zinc-200 font-mono font-semibold">{spec.val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Buy Card */}
              <div className="bg-zinc-900/70 p-6 rounded-2xl border border-zinc-800 shadow-xl h-fit space-y-6 backdrop-blur-sm">
                <div>
                  <p className="text-[9px] text-zinc-500 uppercase font-black tracking-widest mb-1">Harga Resmi</p>
                  {selectedGame.price === 0 ? (
                    <p className="text-3xl font-black text-emerald-400">{t.freePlay}</p>
                  ) : (
                    <p className="text-3xl font-black text-yellow-400 font-mono">{formatRp(selectedGame.price)}</p>
                  )}
                  <p className="text-[10px] text-zinc-600 mt-1 font-mono">*Belum termasuk PPN 11%</p>
                </div>

                <div className="border-t border-zinc-800 pt-5 space-y-3">
                  {myLibrary.includes(selectedGame.id) ? (
                    <div className="w-full text-center py-3.5 bg-zinc-800/60 text-emerald-400 rounded-xl font-black text-xs uppercase border border-zinc-700/50 tracking-wider">
                      {t.inLibrary}
                    </div>
                  ) : (
                    <button
                      onClick={() => setActivePage("Checkout")}
                      className="w-full py-3.5 bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-black text-xs uppercase tracking-widest rounded-xl hover:from-yellow-300 hover:to-amber-400 active:scale-95 transition-all shadow-[0_0_20px_rgba(234,179,8,0.25)]"
                    >
                      {t.buyBtn}
                    </button>
                  )}

                  <button
                    onClick={(e) => handleWishlist(e, selectedGame.id)}
                    className="w-full py-3 bg-transparent border border-zinc-700 text-zinc-400 hover:border-red-400/50 hover:text-red-400 font-black text-xs uppercase tracking-widest rounded-xl transition-all"
                  >
                    {wishlist.includes(selectedGame.id) ? "❤️ Di Wishlist" : "🤍 Tambah Wishlist"}
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ==================== CHECKOUT PAGE ==================== */}
        {activePage === "Checkout" && selectedGame && (
          <section className="max-w-4xl mx-auto space-y-4">
            <button onClick={() => setActivePage("Detail")} className="text-zinc-500 hover:text-yellow-400 text-xs font-bold uppercase tracking-wider transition-colors">
              {t.backToDetail}
            </button>

            <div className="bg-[#0d0d12] rounded-3xl p-6 sm:p-10 border border-zinc-800/60 shadow-2xl grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left: Payment */}
              <div className="space-y-7">
                <div>
                  <h2 className="text-xl font-black text-white uppercase italic border-b border-zinc-800 pb-4">{t.checkoutTitle}</h2>
                  <div className="mt-4 p-4 bg-black/40 rounded-xl border border-zinc-800/60">
                    <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest">Akun Terhubung</p>
                    <p className="text-yellow-400 font-black text-sm mt-1">{username}</p>
                    <p className="text-[10px] text-zinc-600 font-mono">UID: #20240140129</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">{t.paymentMethod}</h3>

                  {[
                    { value: "CC", icon: "💳", label: "Kartu Kredit / Debit" },
                    { value: "QRIS", icon: "📱", label: "QRIS (Gopay / OVO / Dana)" },
                    { value: "VA", icon: "🏦", label: "Virtual Account Bank" },
                  ].map((pm) => (
                    <label
                      key={pm.value}
                      className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition-all ${paymentMethod === pm.value ? 'bg-yellow-400/10 border-yellow-400/60' : 'bg-zinc-900/30 border-zinc-800 hover:border-zinc-700'}`}
                    >
                      <input type="radio" name="payment" checked={paymentMethod === pm.value} onChange={() => setPaymentMethod(pm.value)} className="accent-yellow-400 w-4 h-4" />
                      <span className="text-sm">{pm.icon}</span>
                      <span className="text-sm font-semibold text-zinc-300">{pm.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Right: Summary */}
              <div className="bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800/60 flex flex-col justify-between">
                <div className="space-y-5">
                  <h3 className="text-xs font-black text-white uppercase tracking-widest border-b border-zinc-700 pb-4">{t.orderSummary}</h3>

                  {/* Game Preview */}
                  <div className="flex gap-4 items-center bg-black/30 p-3 rounded-xl border border-zinc-800/40">
                    <GameImage
                      src={selectedGame.image}
                      fallback={selectedGame.backupImage}
                      alt={selectedGame.title}
                      className="w-16 h-16 object-cover rounded-xl border border-zinc-700"
                    />
                    <div>
                      <p className="font-black text-xs text-white uppercase leading-tight">{selectedGame.title}</p>
                      <p className="text-[10px] text-zinc-500 mt-1">{selectedGame.genre} • {selectedGame.developer}</p>
                      <StarRating rating={selectedGame.rating} />
                    </div>
                  </div>

                  {/* Price Breakdown */}
                  <div className="border-t border-zinc-700/50 pt-4 space-y-2.5 font-mono text-sm">
                    {[
                      { label: "Harga Normal", val: formatRp(selectedGame.price) },
                      { label: "Pajak PPN (11%)", val: formatRp(taxPPN) },
                      { label: adminLabel, val: formatRp(adminFee) },
                    ].map((row) => (
                      <div key={row.label} className="flex justify-between text-zinc-400 text-xs">
                        <span>{row.label}</span><span>{row.val}</span>
                      </div>
                    ))}

                    <div className="flex justify-between text-yellow-400 font-black pt-3 border-t border-zinc-700/50">
                      <span className="text-xs uppercase tracking-wider">Total Bayar</span>
                      <span className="text-lg">{formatRp(totalPayment)}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className={`w-full mt-6 py-4 rounded-xl font-black text-sm uppercase tracking-widest transition-all shadow-lg ${isProcessing ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' : 'bg-emerald-500 hover:bg-emerald-400 text-white active:scale-95 shadow-[0_0_20px_rgba(16,185,129,0.2)]'}`}
                >
                  {isProcessing ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-zinc-500 border-t-transparent rounded-full animate-spin" />
                      {t.processingPayment}
                    </span>
                  ) : t.payNow}
                </button>
              </div>
            </div>
          </section>
        )}

        {/* ==================== PROFILE PAGE ==================== */}
        {activePage === "Profil Saya" && (
          <section className="max-w-4xl mx-auto space-y-4">
            <button onClick={() => setActivePage("Store")} className="text-zinc-500 hover:text-yellow-400 text-xs font-bold uppercase tracking-wider transition-colors">
              ← {t.backToStore}
            </button>

            <div className="bg-[#0d0d12] rounded-3xl border border-zinc-800/60 shadow-2xl overflow-hidden">
              {/* Profile Header */}
              <div className="bg-gradient-to-r from-yellow-400/5 to-transparent border-b border-zinc-800 p-6 sm:p-10">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-7">
                  <div className="relative flex-shrink-0">
                    <img
                      src={`https://api.dicebear.com/8.x/miniavs/svg?seed=${username}&backgroundColor=facc15`}
                      alt="Avatar"
                      className="w-28 h-28 rounded-2xl border-2 border-yellow-400/50 bg-zinc-900 shadow-xl object-cover"
                    />
                    <span className="absolute -bottom-2 -right-2 w-5 h-5 bg-emerald-500 rounded-full border-2 border-zinc-950" title="Online" />
                  </div>

                  <div className="flex-1 text-center md:text-left w-full space-y-4">
                    <div>
                      <p className="text-[9px] font-bold text-yellow-400/70 uppercase tracking-[0.2em]">{t.memberType}</p>
                      {isEditingName ? (
                        <div className="mt-2 flex items-center justify-center md:justify-start gap-2">
                          <input
                            type="text"
                            value={tempName}
                            onChange={(e) => setTempName(e.target.value)}
                            autoFocus
                            className="bg-zinc-900 border border-yellow-400/60 text-white px-3 py-2 rounded-xl focus:outline-none font-black text-xl w-44"
                          />
                          <button
                            onClick={() => { if (tempName.trim()) setUsername(tempName); setIsEditingName(false); }}
                            className="bg-yellow-400 text-black px-3 py-2 rounded-xl font-black text-xs uppercase"
                          >
                            {t.saveProfile}
                          </button>
                        </div>
                      ) : (
                        <div className="mt-1 flex items-center justify-center md:justify-start gap-2">
                          <h2 className="text-2xl sm:text-3xl font-black text-white uppercase">{username}</h2>
                          <button onClick={() => { setTempName(username); setIsEditingName(true); }} className="text-zinc-600 hover:text-yellow-400 transition-colors text-sm">✏️</button>
                        </div>
                      )}
                      <p className="text-[10px] text-zinc-600 font-mono mt-1">UID: #20240140129</p>
                    </div>

                    {/* Stats Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {/* Level */}
                      <div className="bg-black/40 p-4 rounded-xl border border-zinc-800/60">
                        <div className="flex justify-between items-end mb-2">
                          <p className="text-[9px] text-zinc-500 uppercase tracking-widest font-bold">{t.levelLabel}</p>
                          <p className="font-mono font-black text-yellow-400 text-lg">Lv.{userLevel}</p>
                        </div>
                        <div className="w-full bg-zinc-800 rounded-full h-1.5">
                          <div className="bg-gradient-to-r from-yellow-400 to-amber-500 h-1.5 rounded-full transition-all duration-1000" style={{ width: `${levelProgress}%` }} />
                        </div>
                        <p className="text-[9px] text-zinc-600 mt-1.5 font-mono">{levelProgress}% ke Level berikutnya</p>
                      </div>

                      {/* Total Games */}
                      <div className="bg-black/40 p-4 rounded-xl border border-zinc-800/60 flex flex-col items-center justify-center">
                        <p className="text-[9px] text-zinc-500 uppercase tracking-widest font-bold">{t.totalGames}</p>
                        <p className="font-mono font-black text-white text-3xl mt-1">{myLibrary.length}</p>
                      </div>

                      {/* Asset Value */}
                      <div className="bg-black/40 p-4 rounded-xl border border-zinc-800/60 flex flex-col items-center justify-center">
                        <p className="text-[9px] text-zinc-500 uppercase tracking-widest font-bold">{t.assetValue}</p>
                        <p className="font-mono font-black text-emerald-400 text-base mt-1 text-center">{totalAssetValue === 0 ? "Rp 0" : formatRp(totalAssetValue)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Library & Wishlist */}
              <div className="p-6 sm:p-10 space-y-8">
                {/* Library */}
                <div>
                  <h3 className="text-xs uppercase font-black text-white tracking-widest mb-4 flex items-center gap-2">
                    <span>👾</span> {t.ownedTitle}
                    <span className="text-zinc-600 font-mono">({myLibrary.length})</span>
                  </h3>
                  {myLibrary.length === 0 ? (
                    <p className="text-xs text-zinc-600 bg-zinc-900/30 p-4 rounded-xl border border-zinc-800/40 text-center">Library masih kosong.</p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      {GAMES_DATA.filter((g) => myLibrary.includes(g.id)).map((game) => (
                        <div
                          key={game.id}
                          onClick={() => { setSelectedGame(game); setActivePage("Detail"); }}
                          className="bg-black/30 p-3 rounded-xl border border-zinc-800/40 hover:border-yellow-400/30 flex items-center gap-3 cursor-pointer transition-all group"
                        >
                          <GameImage
                            src={game.image}
                            fallback={game.backupImage}
                            alt={game.title}
                            className="w-14 h-14 object-cover rounded-xl border border-zinc-700/50 flex-shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-black text-xs text-white group-hover:text-yellow-400 truncate uppercase transition-colors">{game.title}</p>
                            <p className="text-[9px] text-zinc-600 font-mono mt-0.5">{t.permanentLicense}</p>
                            <StarRating rating={game.rating} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Wishlist */}
                <div className="border-t border-zinc-800 pt-8">
                  <h3 className="text-xs uppercase font-black text-white tracking-widest mb-4 flex items-center gap-2">
                    <span>❤️</span> {t.wishlistTitle}
                    <span className="text-zinc-600 font-mono">({wishlist.length})</span>
                  </h3>

                  {wishlist.length === 0 ? (
                    <p className="text-xs text-zinc-600 bg-zinc-900/30 p-4 rounded-xl border border-zinc-800/40 text-center">{t.noWishlist}</p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      {GAMES_DATA.filter((g) => wishlist.includes(g.id)).map((game) => (
                        <div key={game.id} className="bg-black/30 p-3 rounded-xl border border-zinc-800/40 flex items-center gap-3">
                          <GameImage
                            src={game.image}
                            fallback={game.backupImage}
                            alt={game.title}
                            className="w-14 h-14 object-cover rounded-xl border border-zinc-700/50 flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-black text-xs text-white truncate uppercase">{game.title}</p>
                            <p className="text-[9px] text-zinc-500 mt-0.5 font-mono">{formatRp(game.price) ?? t.freePlay}</p>
                          </div>
                          <button
                            onClick={(e) => handleWishlist(e, game.id)}
                            className="text-[9px] text-red-500 hover:text-red-400 font-black bg-zinc-900 hover:bg-zinc-800 px-2.5 py-1.5 rounded-lg transition-colors flex-shrink-0"
                          >
                            {t.removeWishlist}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ==================== SETTINGS PAGE ==================== */}
        {activePage === "Pengaturan" && (
          <section className="max-w-xl mx-auto space-y-4">
            <button onClick={() => setActivePage("Store")} className="text-zinc-500 hover:text-yellow-400 text-xs font-bold uppercase tracking-wider transition-colors">
              ← {t.backToStore}
            </button>

            <div className="bg-[#0d0d12] rounded-3xl p-6 sm:p-10 border border-zinc-800/60 shadow-2xl space-y-6">
              <h2 className="text-xl font-black text-white uppercase italic border-b border-zinc-800 pb-4">{t.systemConfig}</h2>

              {/* Language */}
              <div className="flex justify-between items-center bg-black/30 p-4 rounded-xl border border-zinc-800/40">
                <div>
                  <p className="text-xs font-black text-zinc-300 uppercase tracking-widest">{t.systemLang}</p>
                  <p className="text-[10px] text-zinc-600 mt-0.5">UI akan berubah seluruhnya</p>
                </div>
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value)}
                  className="bg-zinc-900 border border-zinc-700 text-yellow-400 text-xs font-black px-4 py-2 rounded-xl outline-none cursor-pointer hover:border-yellow-400/50 transition-colors"
                >
                  <option value="ID">🇮🇩 INDONESIA</option>
                  <option value="EN">🇬🇧 ENGLISH</option>
                </select>
              </div>

              {/* 2FA */}
              <div className="flex justify-between items-center bg-black/30 p-4 rounded-xl border border-zinc-800/40">
                <div>
                  <p className="text-xs font-black text-zinc-300 uppercase tracking-widest">{t.security2FA}</p>
                  <p className="text-[10px] text-zinc-600 mt-0.5">Autentikasi dua faktor akun</p>
                </div>
                <button
                  onClick={() => { setIs2FAEnabled(!is2FAEnabled); showToast(`2FA ${!is2FAEnabled ? 'diaktifkan' : 'dinonaktifkan'}`); }}
                  className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${is2FAEnabled ? 'bg-yellow-400 text-black shadow-[0_0_12px_rgba(234,179,8,0.3)]' : 'bg-zinc-800 text-zinc-500 border border-zinc-700'}`}
                >
                  {is2FAEnabled ? t.active : t.inactive}
                </button>
              </div>

              {/* Test Notification */}
              <div className="flex justify-between items-center bg-black/30 p-4 rounded-xl border border-zinc-800/40">
                <div>
                  <p className="text-xs font-black text-zinc-300 uppercase tracking-widest">{t.testUI}</p>
                  <p className="text-[10px] text-zinc-600 mt-0.5">Cek komponen notifikasi</p>
                </div>
                <button
                  onClick={() => showToast("Sistem berjalan normal! 🚀")}
                  className="bg-zinc-800 border border-zinc-700 text-white px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider hover:bg-zinc-700 transition-colors"
                >
                  {t.testNotif}
                </button>
              </div>

              {/* Logout */}
              <div className="pt-4 border-t border-zinc-800">
                <button
                  onClick={handleLogout}
                  className="w-full bg-red-500/8 hover:bg-red-500 border border-red-500/40 hover:border-red-500 text-red-400 hover:text-white py-3.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all"
                >
                  🚪 {t.logoutBtn}
                </button>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* FOOTER */}
      <footer className="mt-16 border-t border-zinc-900 py-8 text-center px-4 font-mono">
        <p className="text-yellow-400/50 font-black uppercase tracking-[0.3em] text-[10px]">
          © 2026 {t.navStore} NETWORK
        </p>
        <p className="text-zinc-700 text-[9px] mt-1 uppercase tracking-widest">{t.footerSub}</p>
      </footer>
    </div>
  );
}