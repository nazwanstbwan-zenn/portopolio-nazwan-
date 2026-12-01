/* ==========================================================================
   NAZWAN.UX — Lightweight Space Starfield & Interactive Logic
   ========================================================================== */

(function () {
  // 1. Lightweight Deep-Space Starfield (Zero external dependencies)
  const canvas = document.getElementById("space-canvas");
  const ctx = canvas.getContext("2d");
  let stars = [];
  let width = 0;
  let height = 0;

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.min(95, Math.floor((width * height) / 15000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.3,
      v: Math.random() * 0.16 + 0.04,
      a: Math.random() * 0.65 + 0.25,
      cyan: Math.random() > 0.78
    }));
  }

  function renderSpace() {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.documentElement.getAttribute("data-theme") === "light";

    for (const s of stars) {
      s.y -= s.v;
      if (s.y < 0) {
        s.y = height;
        s.x = Math.random() * width;
      }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      if (isLight) {
        ctx.fillStyle = s.cyan ? `rgba(8, 145, 178, ${s.a * 0.55})` : `rgba(15, 23, 42, ${s.a * 0.25})`;
      } else {
        ctx.fillStyle = s.cyan ? `rgba(34, 211, 238, ${s.a})` : `rgba(226, 232, 240, ${s.a * 0.75})`;
      }
      ctx.fill();
    }
    requestAnimationFrame(renderSpace);
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
  renderSpace();

  // 2. Bilingual Dictionary (ID / EN)
  const i18n = {
    id: {
      nav_home: "Home",
      nav_about: "Tentang",
      nav_skills: "Keahlian",
      nav_projects: "Proyek",
      nav_exp: "Pengalaman",
      nav_edu: "Pendidikan",
      nav_contact: "Kontak",
      hero_greeting: "Halo, saya",
      hero_subrole: "Calon Web Developer Profesional",
      hero_desc: "Merancang antarmuka digital yang bersih, fungsional, dan terstruktur dari logika algoritma hingga pengalaman pengguna yang berkesan.",
      btn_explore: "Lihat Karya",
      btn_cv: "Unduh CV",
      btn_contact: "Kontak",
      metric_focus: "Fokus Utama",
      metric_major: "Pengembangan Perangkat Lunak & Gim",
      metric_status: "Aktif Berkarya",
      about_title: "Tentang Saya",
      about_p1: "Saya adalah siswa kelas <strong>X PPLG A</strong> di <strong>SMKN 2 Banjarmasin</strong> yang memiliki minat dalam bidang teknologi, khususnya pemrograman, pembuatan website, desain UI/UX, dan pengembangan game.",
      about_p2: "Saya percaya desain antarmuka yang baik bukan sekadar tampilan menarik, melainkan kemudahan pengguna saat berinteraksi. Saya terus belajar dan mengasah kemampuan setiap hari agar dapat berkembang menjadi <strong>Web Developer & UI/UX Designer</strong> profesional di masa depan.",
      bio_heading: "Identitas Ringkas",
      spec_name: "Nama Lengkap",
      spec_role: "Peran",
      spec_school: "Sekolah",
      spec_class: "Kelas / Jurusan",
      spec_goal: "Tujuan Karier",
      spec_goal_val: "Web Developer Profesional",
      skills_title: "Keahlian & Perangkat",
      skills_desc: "Kompetensi teknis dan nonteknis yang sedang saya pelajari dan terapkan secara konsisten.",
      skills_tech: "Keahlian Teknis",
      lvl_basic_good: "Dasar - Baik",
      lvl_good: "Terstruktur",
      lvl_learning: "Dasar",
      sk_uiux: "Desain UI/UX Dasar",
      sk_algo: "Flowchart & Algoritma",
      sk_prog: "Pemrograman Dasar",
      skills_tools: "Tools Utama",
      tool_vscode: "Editor Kode Web",
      tool_canva: "Wireframe, Aset & Desain Visual",
      tool_scratch: "Logika Gim & Interaktivitas",
      tool_office: "Dokumentasi & Presentasi",
      skills_soft: "Keahlian Nonteknis",
      soft_1: "Pemecahan Masalah",
      soft_2: "Berpikir Logis",
      soft_3: "Komunikasi & Kerja Tim",
      soft_4: "Manajemen Waktu",
      proj_title: "Proyek & Karya",
      filter_all: "Semua",
      proj1_desc: "Permainan edukasi berhitung yang terinspirasi dari mekanik jalur angka ala <em>Last War</em> (+1, +2, -3). Pemain mengendalikan ular di tiga jalur untuk mengumpulkan apel bernomor hingga jumlahnya pas sesuai angka soal yang diminta.",
      role_lbl: "Peran:",
      btn_case_study: "Detail Studi Kasus & Simulasi",
      proj2_title: "Website Portofolio Digital",
      proj2_desc: "Perancangan identitas digital pribadi bertema futuristik dengan palet hitam, biru navy, dan cyan. Dibangun dengan struktur kode bersih, responsif di ponsel dan laptop, serta mendukung dua bahasa.",
      proj3_title: "Rancangan Alur & Wireframe Aplikasi",
      proj3_desc: "Dokumentasi tugas produktif PPLG berupa pemetaan diagram alir (flowchart), logika percabangan, serta rancangan tata letak antarmuka awal menggunakan Canva sebelum tahap pengkodean.",
      exp_title: "Pengalaman & Aktivitas",
      exp_time_1: "2025 — Sekarang",
      exp_role_1: "Proyek Mandiri & Tugas Praktik PPLG",
      exp_desc_1: "Belum memiliki pengalaman PKL atau pekerjaan profesional, namun aktif mengerjakan berbagai proyek sekolah di bidang pemrograman dasar, perancangan flowchart, desain UI/UX, dan pembuatan gim edukasi seperti Game Ular Angka.",
      edu_title: "Pendidikan & Sertifikat",
      edu_time: "Kelas X • Aktif",
      edu_major: "Kompetensi Keahlian: Pengembangan Perangkat Lunak dan Gim (PPLG) — X PPLG A",
      edu_desc: "Mempelajari dasar-dasar rekayasa perangkat lunak, pemrograman web (HTML & CSS), algoritma pemrograman, dan perancangan antarmuka pengguna.",
      cert_title: "Sertifikat & Pencapaian",
      cert_desc: "Belum memiliki sertifikat eksternal yang ditampilkan saat ini. Bagian ini disiapkan untuk dokumentasi pelatihan dan sertifikasi kompetensi mendatang.",
      contact_title: "Mari Terhubung",
      contact_desc: "Tertarik berdiskusi mengenai desain UI/UX, proyek kolaborasi sekolah, atau pengembangan web? Silakan hubungi saya melalui tautan di bawah atau kirim pesan langsung.",
      btn_copy: "Salin",
      form_name: "Nama Anda",
      form_email: "Email Anda",
      form_msg: "Pesan",
      form_send: "Kirim Pesan via Email",
      back_top: "Kembali ke Atas ↑",
      cs_bg_title: "Latar Belakang & Konsep",
      cs_bg_desc: "Terinspirasi dari mekanik permainan <em>Last War</em> di mana pemain memilih jalur operasi matematika (+1, +2, -3). Pemain mengendalikan ular di tiga jalur untuk mengumpulkan apel bernomor hingga panjang/nilai ular sesuai dengan target angka soal.",
      cs_goal_title: "Tujuan & Pembelajaran",
      cs_goal_desc: "Melatih kecepatan berhitung tambah-kurang dengan suasana santai tanpa tekanan 'kalah instan', sekaligus menerapkan logika percabangan, variabel skor, dan perancangan UI ramah pengguna.",
      sim_hint: "Klik tombol operasi di bawah untuk mencocokkan nilai ular dengan angka target!",
      sim_current: "Nilai Ular Saat Ini"
    },
    en: {
      nav_home: "Home",
      nav_about: "About",
      nav_skills: "Skills",
      nav_projects: "Projects",
      nav_exp: "Experience",
      nav_edu: "Education",
      nav_contact: "Contact",
      hero_greeting: "Hello, I am",
      hero_subrole: "Aspiring Professional Web Developer",
      hero_desc: "Designing clean, functional, and structured digital interfaces—from algorithmic logic to memorable user experiences.",
      btn_explore: "Explore Work",
      btn_cv: "Download CV",
      btn_contact: "Contact",
      metric_focus: "Primary Focus",
      metric_major: "Software & Game Development",
      metric_status: "Active Creator",
      about_title: "About Me",
      about_p1: "I am a <strong>10th-grade PPLG A</strong> student at <strong>SMKN 2 Banjarmasin</strong> with a strong interest in technology, especially programming, web development, UI/UX design, and game development.",
      about_p2: "I believe good interface design is not just about visuals, but making user interaction effortless. I continuously learn and sharpen my skills every day to become a professional <strong>Web Developer & UI/UX Designer</strong>.",
      bio_heading: "Quick Profile",
      spec_name: "Full Name",
      spec_role: "Role",
      spec_school: "School",
      spec_class: "Class / Major",
      spec_goal: "Career Goal",
      spec_goal_val: "Professional Web Developer",
      skills_title: "Skills & Toolset",
      skills_desc: "Technical and soft skills I am actively learning and applying in school projects.",
      skills_tech: "Technical Skills",
      lvl_basic_good: "Basic - Good",
      lvl_good: "Structured",
      lvl_learning: "Foundational",
      sk_uiux: "Basic UI/UX Design",
      sk_algo: "Flowcharts & Algorithms",
      sk_prog: "Basic Programming",
      skills_tools: "Primary Tools",
      tool_vscode: "Web Code Editor",
      tool_canva: "Wireframes, Assets & Visual Design",
      tool_scratch: "Game Logic & Interactivity",
      tool_office: "Documentation & Presentations",
      skills_soft: "Soft Skills",
      soft_1: "Problem Solving",
      soft_2: "Logical Thinking",
      soft_3: "Communication & Teamwork",
      soft_4: "Time Management",
      proj_title: "Projects & Works",
      filter_all: "All",
      proj1_desc: "An educational math game inspired by <em>Last War</em> lane mechanics (+1, +2, -3). Players steer a snake across three lanes to collect numbered apples until its count matches the target question.",
      role_lbl: "Role:",
      btn_case_study: "Case Study & Interactive Demo",
      proj2_title: "Digital Portfolio Website",
      proj2_desc: "A personal digital identity crafted with a clean deep-space aesthetic in black, navy blue, and cyan. Built with lightweight responsive code and bilingual support.",
      proj3_title: "Application Flow & Wireframe Design",
      proj3_desc: "PPLG coursework documentation covering flowcharts, branching logic, and early UI layout wireframes designed in Canva prior to coding.",
      exp_title: "Experience & Activities",
      exp_time_1: "2025 — Present",
      exp_role_1: "Independent Projects & PPLG Practical Assignments",
      exp_desc_1: "No formal internship (PKL) or industry job yet, but actively building school projects in basic programming, flowchart modeling, UI/UX design, and educational games like Game Ular Angka.",
      edu_title: "Education & Certificates",
      edu_time: "Grade X • Active",
      edu_major: "Major: Software and Game Development (PPLG) — X PPLG A",
      edu_desc: "Studying software engineering fundamentals, web programming (HTML & CSS), algorithms, and user interface design.",
      cert_title: "Certificates & Achievements",
      cert_desc: "No external certificates displayed yet. This section is prepared for upcoming training and competency certifications.",
      contact_title: "Let's Connect",
      contact_desc: "Interested in discussing UI/UX design, school project collaborations, or web development? Reach out via the links below or send a direct message.",
      btn_copy: "Copy",
      form_name: "Your Name",
      form_email: "Your Email",
      form_msg: "Message",
      form_send: "Send Message via Email",
      back_top: "Back to Top ↑",
      cs_bg_title: "Background & Concept",
      cs_bg_desc: "Inspired by <em>Last War</em> gate mechanics (+1, +2, -3). Players guide a snake across three lanes to collect numbered apples so the snake's value matches the target number.",
      cs_goal_title: "Objective & Learning",
      cs_goal_desc: "Practices addition and subtraction speed in a relaxed, no-instant-fail environment while applying conditional logic, score variables, and user-friendly UI.",
      sim_hint: "Click the lane operations below to match the snake value with the target number!",
      sim_current: "Current Snake Value"
    }
  };

  let currentLang = "id";
  const langToggle = document.getElementById("lang-toggle");
  const langLabel = document.getElementById("lang-label");

  function applyLanguage(lang) {
    currentLang = lang;
    langLabel.textContent = lang.toUpperCase();
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (i18n[lang][key]) {
        el.innerHTML = i18n[lang][key];
      }
    });
  }

  langToggle.addEventListener("click", () => {
    applyLanguage(currentLang === "id" ? "en" : "id");
    showToast(currentLang === "id" ? "Bahasa diubah ke Indonesia" : "Language switched to English");
  });

  // 3. Dark / Light Theme Toggle
  const themeToggle = document.getElementById("theme-toggle");
  const iconSun = document.getElementById("icon-sun");
  const iconMoon = document.getElementById("icon-moon");

  themeToggle.addEventListener("click", () => {
    const html = document.documentElement;
    const isDark = html.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";
    html.setAttribute("data-theme", next);
    iconSun.classList.toggle("hidden", next === "light");
    iconMoon.classList.toggle("hidden", next === "dark");
  });

  // 4. Mobile Navigation & Active Link Tracking
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");

  menuToggle.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => navMenu.classList.remove("open"));
  });

  // 5. Project Category Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      projectCards.forEach((card) => {
        const cats = card.getAttribute("data-category") || "";
        card.style.display = filter === "all" || cats.includes(filter) ? "flex" : "none";
      });
    });
  });

  // 6. Case Study Modal & Mini Simulator (Game Ular Angka)
  const modal = document.getElementById("case-modal");
  const openModalBtn = document.getElementById("open-case-study");
  const closeModalBtn = document.getElementById("close-modal");

  openModalBtn.addEventListener("click", () => modal.classList.remove("hidden"));
  closeModalBtn.addEventListener("click", () => modal.classList.add("hidden"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });

  let simCurrent = 5;
  let simTarget = 10;
  const simValEl = document.getElementById("sim-value");
  const simTargetEl = document.getElementById("sim-target");
  const simDotsEl = document.getElementById("sim-dots");
  const simStatusEl = document.getElementById("sim-status");

  function renderSim() {
    simValEl.textContent = simCurrent;
    simTargetEl.textContent = simTarget;
    simDotsEl.innerHTML = "";
    const visualCount = Math.max(0, Math.min(20, simCurrent));
    for (let i = 0; i < visualCount; i++) {
      const dot = document.createElement("span");
      dot.className = "s-dot";
      simDotsEl.appendChild(dot);
    }
    if (simCurrent === simTarget) {
      simStatusEl.textContent = currentLang === "id" ? "Pas! Target tercapai 🎉" : "Exact match! Target reached 🎉";
      simStatusEl.style.color = "var(--cyan)";
    } else {
      simStatusEl.textContent =
        currentLang === "id" ? `Sesuaikan angka menjadi ${simTarget}` : `Match the number to ${simTarget}`;
      simStatusEl.style.color = "var(--text-primary)";
    }
  }

  document.querySelectorAll(".lane-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const delta = parseInt(btn.getAttribute("data-op"), 10);
      simCurrent = Math.max(1, simCurrent + delta);
      renderSim();
    });
  });

  document.getElementById("sim-reset").addEventListener("click", () => {
    simCurrent = Math.floor(Math.random() * 6) + 3;
    simTarget = Math.floor(Math.random() * 10) + 7;
    if (simTarget === simCurrent) simTarget += 3;
    renderSim();
  });

  renderSim();

  // 7. Download Printable / Clean CV File
  document.getElementById("download-cv-btn").addEventListener("click", () => {
    const cvWindow = window.open("", "_blank");
    if (!cvWindow) {
      showToast("Izinkan pop-up browser untuk mengunduh/mencetak CV.");
      return;
    }
    cvWindow.document.write(`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<title>CV - Muhammad Nazwan Saputra</title>
<style>
  body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; max-width: 780px; margin: 32px auto; padding: 0 24px; line-height: 1.55; }
  header { border-bottom: 2px solid #0891b2; padding-bottom: 14px; margin-bottom: 18px; display: flex; justify-content: space-between; align-items: flex-end; }
  h1 { margin: 0; font-size: 24px; color: #0b152c; }
  .role { color: #0891b2; font-weight: 600; font-size: 15px; }
  .meta { font-size: 13px; color: #334155; text-align: right; }
  h2 { font-size: 15px; text-transform: uppercase; letter-spacing: 0.05em; color: #0b152c; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 18px; }
  ul { padding-left: 18px; margin: 8px 0; }
  li { margin-bottom: 4px; font-size: 14px; }
  p { font-size: 14px; margin: 6px 0; }
  @media print { body { margin: 0; } }
</style>
</head>
<body>
  <header>
    <div>
      <h1>Muhammad Nazwan Saputra</h1>
      <div class="role">UI/UX Designer &amp; Calon Web Developer</div>
    </div>
    <div class="meta">
      <div>SMKN 2 Banjarmasin • X PPLG A</div>
      <div>Email: nazwanstbwan@gmail.com</div>
      <div>GitHub: github.com/nazwanstbwan-zenn | IG: @nazzsptr_</div>
    </div>
  </header>
  <h2>Profil Singkat</h2>
  <p>Siswa kelas X PPLG A di SMKN 2 Banjarmasin dengan minat pada pemrograman, pembuatan website, desain UI/UX, dan pengembangan game. Berkomitmen terus belajar untuk menjadi Web Developer profesional.</p>
  <h2>Pendidikan</h2>
  <p><strong>SMKN 2 Banjarmasin</strong> — Jurusan Pengembangan Perangkat Lunak dan Gim (X PPLG A)</p>
  <h2>Keahlian &amp; Tools</h2>
  <ul>
    <li><strong>Keahlian:</strong> HTML &amp; CSS Dasar, Pemrograman Dasar, Desain UI/UX Dasar, Flowchart &amp; Algoritma.</li>
    <li><strong>Tools:</strong> Visual Studio Code, Canva, Scratch, Microsoft Office.</li>
  </ul>
  <h2>Proyek &amp; Pengalaman</h2>
  <ul>
    <li><strong>Game Ular Angka:</strong> Merancang gim edukasi berhitung tiga jalur terinspirasi mekanik <em>Last War</em> (+1, +2, -3) untuk mencocokkan angka soal.</li>
    <li><strong>Proyek Sekolah PPLG:</strong> Pembuatan website portofolio responsif serta penyusunan flowchart dan wireframe antarmuka.</li>
  </ul>
  <script>window.onload = function(){ window.print(); };<\/script>
</body>
</html>`);
    cvWindow.document.close();
  });

  // 8. Copy Email & Contact Form Handler
  document.getElementById("copy-email").addEventListener("click", () => {
    navigator.clipboard?.writeText("nazwanstbwan@gmail.com");
    showToast(currentLang === "id" ? "Email disalin: nazwanstbwan@gmail.com" : "Email copied: nazwanstbwan@gmail.com");
  });

  document.getElementById("contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const email = document.getElementById("sender-email").value.trim();
    const msg = document.getElementById("sender-msg").value.trim();
    const subject = encodeURIComponent(`Portofolio Nazwan — Pesan dari ${name}`);
    const body = encodeURIComponent(`Nama: ${name}
Email: ${email}

Pesan:
${msg}`);
    window.location.href = `mailto:nazwanstbwan@gmail.com?subject=${subject}&body=${body}`;
    showToast(currentLang === "id" ? "Membuka aplikasi email..." : "Opening email client...");
  });

  // 9. Scroll Reveal Observer
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // Toast Helper
  let toastTimer;
  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }
})();
