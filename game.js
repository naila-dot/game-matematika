/* ==========================================================================
   Kapten Caca: Berburu Harta Pulau Bilangan
   Interactive Treasure-Hunt Math Adventure (SD Kelas 5 — Bilangan Cacah)
   Zero-dependency vanilla JS with custom SVG characters & Web Audio SFX
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'kapten_caca_bilangan_v1';
  const QUESTIONS_PER_ISLAND = 6;
  const MAX_HEARTS = 3;
  const MAX_HINTS = 3;

  // ==================== Cute Inline SVG Art ====================
  function getCaptainSVG(mood = 'happy') {
    const eyes =
      mood === 'celebrate'
        ? `<path d="M58 92 Q64 84 70 92" stroke="#2b3248" stroke-width="4" fill="none" stroke-linecap="round"/>
           <path d="M90 92 Q96 84 102 92" stroke="#2b3248" stroke-width="4" fill="none" stroke-linecap="round"/>`
        : mood === 'oops'
        ? `<circle cx="64" cy="91" r="6" fill="#2b3248"/><circle cx="66" cy="89" r="2" fill="#fff"/>
           <circle cx="96" cy="91" r="6" fill="#2b3248"/><circle cx="98" cy="89" r="2" fill="#fff"/>`
        : `<ellipse cx="64" cy="90" rx="6.5" ry="7.5" fill="#2b3248"/>
           <circle cx="66.5" cy="87" r="2.5" fill="#fff"/>
           <ellipse cx="96" cy="90" rx="6.5" ry="7.5" fill="#2b3248"/>
           <circle cx="98.5" cy="87" r="2.5" fill="#fff"/>`;

    const mouth =
      mood === 'oops'
        ? `<path d="M72 108 Q80 102 88 108" stroke="#2b3248" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
        : mood === 'celebrate'
        ? `<path d="M68 103 Q80 118 92 103 Z" fill="#ff6b6b" stroke="#2b3248" stroke-width="3" stroke-linejoin="round"/>`
        : `<path d="M71 103 Q80 112 89 103" stroke="#2b3248" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;

    return `
      <svg viewBox="0 0 160 160" width="100%" height="100%" role="img" aria-label="Kapten Caca si Rubah Lucu">
        <!-- Tail -->
        <path d="M114 134 Q146 122 142 96 Q130 108 118 116" fill="#ff7b29" stroke="#d95300" stroke-width="3"/>
        <path d="M142 96 Q136 105 129 109 Q138 115 142 96" fill="#fff7e6"/>
        <!-- Body & Pirate Coat -->
        <ellipse cx="80" cy="133" rx="34" ry="23" fill="#00acc1" stroke="#006978" stroke-width="3"/>
        <path d="M66 116 L80 132 L94 116" fill="#ff5252" stroke="#c62828" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="80" cy="138" r="4" fill="#ffd54f"/>
        <circle cx="80" cy="148" r="4" fill="#ffd54f"/>
        <!-- Ears -->
        <path d="M44 74 L38 34 L70 58 Z" fill="#ff8a3d" stroke="#d95300" stroke-width="3" stroke-linejoin="round"/>
        <path d="M48 64 L44 42 L62 56 Z" fill="#ffe0b2"/>
        <path d="M116 74 L122 34 L90 58 Z" fill="#ff8a3d" stroke="#d95300" stroke-width="3" stroke-linejoin="round"/>
        <path d="M112 64 L116 42 L98 56 Z" fill="#ffe0b2"/>
        <!-- Head -->
        <ellipse cx="80" cy="92" rx="42" ry="35" fill="#ff8a3d" stroke="#d95300" stroke-width="3"/>
        <!-- Cream cheeks -->
        <path d="M40 94 Q55 124 80 124 Q105 124 120 94 Q102 90 80 100 Q58 90 40 94 Z" fill="#fff7e6"/>
        <!-- Rosy blush -->
        <ellipse cx="52" cy="100" rx="7" ry="4" fill="#ff8a80" opacity="0.7"/>
        <ellipse cx="108" cy="100" rx="7" ry="4" fill="#ff8a80" opacity="0.7"/>
        <!-- Eyes & Nose -->
        ${eyes}
        <ellipse cx="80" cy="97" rx="5.5" ry="4" fill="#2b3248"/>
        ${mouth}
        <!-- Cute Pirate Tricorn Hat -->
        <path d="M28 60 Q80 8 132 60 Q105 68 80 65 Q55 68 28 60 Z" fill="#37474f" stroke="#263238" stroke-width="3" stroke-linejoin="round"/>
        <path d="M36 58 Q80 48 124 58" fill="none" stroke="#ffca28" stroke-width="5" stroke-linecap="round"/>
        <!-- Golden Star Badge on Hat -->
        <polygon points="80,26 84,36 95,36 86,42 89,52 80,46 71,52 74,42 65,36 76,36" fill="#ffd54f" stroke="#c67c00" stroke-width="2" stroke-linejoin="round"/>
      </svg>
    `;
  }

  function getGuardianSVG(type) {
    const art = {
      crab: `
        <svg viewBox="0 0 140 120" width="100%" height="100%" aria-label="Kepiting Ceria">
          <path d="M28 52 C10 38, 12 18, 28 24 C32 32, 34 38, 38 42" fill="#ff6b6b" stroke="#c92a2a" stroke-width="3" stroke-linecap="round"/>
          <path d="M112 52 C130 38, 128 18, 112 24 C108 32, 106 38, 102 42" fill="#ff6b6b" stroke="#c92a2a" stroke-width="3" stroke-linecap="round"/>
          <path d="M32 78 L16 94 M36 86 L24 104 M108 78 L124 94 M104 86 L116 104" stroke="#c92a2a" stroke-width="6" stroke-linecap="round"/>
          <line x1="56" y1="42" x2="52" y2="24" stroke="#c92a2a" stroke-width="5" stroke-linecap="round"/>
          <line x1="84" y1="42" x2="88" y2="24" stroke="#c92a2a" stroke-width="5" stroke-linecap="round"/>
          <circle cx="52" cy="22" r="9" fill="#fff" stroke="#c92a2a" stroke-width="3"/>
          <circle cx="88" cy="22" r="9" fill="#fff" stroke="#c92a2a" stroke-width="3"/>
          <circle cx="53" cy="22" r="4" fill="#2b3248"/>
          <circle cx="87" cy="22" r="4" fill="#2b3248"/>
          <ellipse cx="70" cy="68" rx="44" ry="30" fill="#ff6b6b" stroke="#c92a2a" stroke-width="3"/>
          <ellipse cx="46" cy="70" rx="6" ry="3.5" fill="#ffc9c9"/>
          <ellipse cx="94" cy="70" rx="6" ry="3.5" fill="#ffc9c9"/>
          <path d="M56 72 Q70 84 84 72" stroke="#2b3248" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        </svg>`,
      octopus: `
        <svg viewBox="0 0 140 120" width="100%" height="100%" aria-label="Gurita Lucu">
          <path d="M36 82 Q24 102 38 106 Q46 108 48 88" fill="#ba68c8" stroke="#7b1fa2" stroke-width="3"/>
          <path d="M56 86 Q50 110 64 108 Q70 106 68 88" fill="#ba68c8" stroke="#7b1fa2" stroke-width="3"/>
          <path d="M74 88 Q74 110 88 108 Q94 102 86 86" fill="#ba68c8" stroke="#7b1fa2" stroke-width="3"/>
          <path d="M96 86 Q112 108 118 96 Q120 88 104 80" fill="#ba68c8" stroke="#7b1fa2" stroke-width="3"/>
          <ellipse cx="70" cy="54" rx="40" ry="36" fill="#ce93d8" stroke="#7b1fa2" stroke-width="3"/>
          <circle cx="54" cy="52" r="7" fill="#2b3248"/><circle cx="56.5" cy="49" r="2.5" fill="#fff"/>
          <circle cx="86" cy="52" r="7" fill="#2b3248"/><circle cx="88.5" cy="49" r="2.5" fill="#fff"/>
          <ellipse cx="42" cy="62" rx="6" ry="3.5" fill="#f48fb1"/>
          <ellipse cx="98" cy="62" rx="6" ry="3.5" fill="#f48fb1"/>
          <path d="M62 66 Q70 73 78 66" stroke="#2b3248" stroke-width="3.5" fill="none" stroke-linecap="round"/>
          <circle cx="90" cy="24" r="9" fill="#ffd54f" stroke="#c67c00" stroke-width="2.5"/>
          <text x="90" y="28" text-anchor="middle" font-size="11" font-weight="bold" fill="#7c4200">🐚</text>
        </svg>`,
      monkey: `
        <svg viewBox="0 0 140 120" width="100%" height="100%" aria-label="Monyet Jenaka">
          <circle cx="28" cy="56" r="16" fill="#a16207" stroke="#713f12" stroke-width="3"/>
          <circle cx="28" cy="56" r="9" fill="#fde68a"/>
          <circle cx="112" cy="56" r="16" fill="#a16207" stroke="#713f12" stroke-width="3"/>
          <circle cx="112" cy="56" r="9" fill="#fde68a"/>
          <ellipse cx="70" cy="62" rx="38" ry="35" fill="#a16207" stroke="#713f12" stroke-width="3"/>
          <ellipse cx="56" cy="56" rx="14" ry="15" fill="#fef3c7"/>
          <ellipse cx="84" cy="56" rx="14" ry="15" fill="#fef3c7"/>
          <ellipse cx="70" cy="76" rx="26" ry="18" fill="#fef3c7"/>
          <circle cx="56" cy="56" r="6" fill="#2b3248"/><circle cx="58" cy="53.5" r="2" fill="#fff"/>
          <circle cx="84" cy="56" r="6" fill="#2b3248"/><circle cx="86" cy="53.5" r="2" fill="#fff"/>
          <ellipse cx="70" cy="70" rx="5" ry="3.5" fill="#5c3a00"/>
          <path d="M58 78 Q70 89 82 78" stroke="#2b3248" stroke-width="3.5" fill="none" stroke-linecap="round"/>
          <path d="M56 26 Q70 12 86 24" fill="#2ecc71" stroke="#1e8449" stroke-width="3"/>
        </svg>`,
      turtle: `
        <svg viewBox="0 0 140 120" width="100%" height="100%" aria-label="Penyu Bijak">
          <ellipse cx="32" cy="72" rx="16" ry="9" transform="rotate(-24 32 72)" fill="#4db6ac" stroke="#00695c" stroke-width="3"/>
          <ellipse cx="108" cy="72" rx="16" ry="9" transform="rotate(24 108 72)" fill="#4db6ac" stroke="#00695c" stroke-width="3"/>
          <ellipse cx="48" cy="96" rx="12" ry="8" fill="#4db6ac" stroke="#00695c" stroke-width="3"/>
          <ellipse cx="92" cy="96" rx="12" ry="8" fill="#4db6ac" stroke="#00695c" stroke-width="3"/>
          <path d="M32 72 Q70 16 108 72 Z" fill="#2e7d32" stroke="#1b5e20" stroke-width="3"/>
          <ellipse cx="70" cy="60" rx="22" ry="14" fill="#66bb6a" stroke="#1b5e20" stroke-width="2.5"/>
          <circle cx="70" cy="40" r="20" fill="#80cbc4" stroke="#00695c" stroke-width="3"/>
          <circle cx="62" cy="37" r="5" fill="#2b3248"/><circle cx="63.5" cy="35" r="1.8" fill="#fff"/>
          <circle cx="78" cy="37" r="5" fill="#2b3248"/><circle cx="79.5" cy="35" r="1.8" fill="#fff"/>
          <circle cx="62" cy="37" r="8" fill="none" stroke="#ffd54f" stroke-width="2.5"/>
          <circle cx="78" cy="37" r="8" fill="none" stroke="#ffd54f" stroke-width="2.5"/>
          <path d="M64 47 Q70 52 76 47" stroke="#2b3248" stroke-width="2.8" fill="none" stroke-linecap="round"/>
        </svg>`,
      dragon: `
        <svg viewBox="0 0 140 120" width="100%" height="100%" aria-label="Naga Pelangi Mungil">
          <path d="M22 68 Q10 42 36 46 Q40 60 32 74 Z" fill="#ffd54f" stroke="#f59e0b" stroke-width="3"/>
          <path d="M118 68 Q130 42 104 46 Q100 60 108 74 Z" fill="#ffd54f" stroke="#f59e0b" stroke-width="3"/>
          <polygon points="48,30 40,12 60,24" fill="#fb7185" stroke="#be123c" stroke-width="2.5"/>
          <polygon points="92,30 100,12 80,24" fill="#fb7185" stroke="#be123c" stroke-width="2.5"/>
          <ellipse cx="70" cy="64" rx="38" ry="34" fill="#818cf8" stroke="#4338ca" stroke-width="3"/>
          <ellipse cx="70" cy="78" rx="22" ry="15" fill="#c7d2fe"/>
          <circle cx="54" cy="56" r="7" fill="#2b3248"/><circle cx="56" cy="53" r="2.5" fill="#fff"/>
          <circle cx="86" cy="56" r="7" fill="#2b3248"/><circle cx="88" cy="53" r="2.5" fill="#fff"/>
          <ellipse cx="42" cy="66" rx="6" ry="3.5" fill="#f9a8d4"/>
          <ellipse cx="98" cy="66" rx="6" ry="3.5" fill="#f9a8d4"/>
          <path d="M60 72 Q70 82 80 72" stroke="#2b3248" stroke-width="3.5" fill="none" stroke-linecap="round"/>
          <polygon points="70,12 73,22 83,22 75,28 78,38 70,32 62,38 65,28 57,22 67,22" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
        </svg>`,
    };
    return art[type] || art.crab;
  }

  function getChestSVG(open = true) {
    if (!open) {
      return `
        <svg viewBox="0 0 180 140" width="100%" height="100%" aria-label="Peti Harta Karun">
          <rect x="26" y="48" width="128" height="74" rx="14" fill="#b45309" stroke="#78350f" stroke-width="5"/>
          <path d="M26 62 Q90 22 154 62 Z" fill="#d97706" stroke="#78350f" stroke-width="5"/>
          <rect x="46" y="40" width="14" height="82" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>
          <rect x="120" y="40" width="14" height="82" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>
          <rect x="76" y="64" width="28" height="26" rx="6" fill="#fde047" stroke="#92400e" stroke-width="3.5"/>
          <circle cx="90" cy="75" r="4" fill="#78350f"/>
        </svg>`;
    }
    return `
      <svg viewBox="0 0 180 145" width="100%" height="100%" aria-label="Peti Harta Karun Terbuka">
        <circle cx="90" cy="54" r="44" fill="#fef08a" opacity="0.72"/>
        <!-- Open Lid -->
        <path d="M26 58 Q90 4 154 58 L146 72 L34 72 Z" fill="#d97706" stroke="#78350f" stroke-width="5" stroke-linejoin="round"/>
        <!-- Glowing Treasure Mound -->
        <ellipse cx="90" cy="70" rx="50" ry="18" fill="#fbbf24" stroke="#b45309" stroke-width="3"/>
        <circle cx="66" cy="64" r="10" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
        <circle cx="92" cy="58" r="11" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
        <circle cx="116" cy="65" r="9" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
        <polygon points="82,42 94,42 100,54 88,64 76,54" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>
        <polygon points="50,52 58,52 62,60 54,67 46,60" fill="#f472b6" stroke="#be185d" stroke-width="2"/>
        <text x="128" y="42" font-size="22">✨</text>
        <text x="36" y="38" font-size="18">⭐</text>
        <!-- Chest Base -->
        <rect x="26" y="72" width="128" height="60" rx="12" fill="#b45309" stroke="#78350f" stroke-width="5"/>
        <rect x="46" y="72" width="14" height="60" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>
        <rect x="120" y="72" width="14" height="60" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>
        <rect x="76" y="84" width="28" height="24" rx="6" fill="#fde047" stroke="#92400e" stroke-width="3.5"/>
        <circle cx="90" cy="95" r="4" fill="#78350f"/>
      </svg>`;
  }

  // ==================== Island Definitions ====================
  const ISLANDS = [
    {
      id: 0,
      theme: 'theme-1',
      emoji: '🏝️',
      name: 'Pulau Pasir Nilai Tempat',
      shortName: 'Nilai Tempat',
      topic: 'Nilai tempat, membaca & mengurai bilangan cacah',
      guardian: 'crab',
      guardianName: 'Kepiting Ceria',
      sticker: { icon: '🧭', name: 'Kompas Emas', desc: 'Menaklukkan Pulau Pasir Nilai Tempat' },
      pos: { x: 11.5, y: 72 },
      intro: 'Halo Penjelajah! Ayo bongkar rahasia ribuan & puluh ribuan!',
    },
    {
      id: 1,
      theme: 'theme-2',
      emoji: '🐚',
      name: 'Teluk Kerang Pembanding',
      shortName: 'Banding & Urut',
      topic: 'Membandingkan (<, =, >) & mengurutkan bilangan',
      guardian: 'octopus',
      guardianName: 'Gurita Mungil',
      sticker: { icon: '👑', name: 'Mahkota Kerang', desc: 'Jago membandingkan di Teluk Kerang' },
      pos: { x: 31.5, y: 36 },
      intro: 'Pilih kapal mana yang membawa koin lebih banyak, ya!',
    },
    {
      id: 2,
      theme: 'theme-3',
      emoji: '🌴',
      name: 'Hutan Kelapa Tambah-Kurang',
      shortName: 'Tambah & Kurang',
      topic: 'Penjumlahan & pengurangan sampai 100.000',
      guardian: 'monkey',
      guardianName: 'Monyet Jenaka',
      sticker: { icon: '🗺️', name: 'Peta Kelapa Ajaib', desc: 'Ahli tambah & kurang di Hutan Kelapa' },
      pos: { x: 50.5, y: 68 },
      intro: 'Ayo hitung koin & kelapa bareng aku, seru banget!',
    },
    {
      id: 3,
      theme: 'theme-4',
      emoji: '🐬',
      name: 'Laguna Ombak Kali-Bagi',
      shortName: 'Kali & Bagi',
      topic: 'Perkalian & pembagian bilangan cacah',
      guardian: 'turtle',
      guardianName: 'Penyu Bijak',
      sticker: { icon: '🔱', name: 'Trisula Ombak', desc: 'Menguasai kali & bagi di Laguna Ombak' },
      pos: { x: 69.5, y: 34 },
      intro: 'Berhitung rapi & teliti adalah kunci membuka harta laut!',
    },
    {
      id: 4,
      theme: 'theme-5',
      emoji: '🏰',
      name: 'Benteng Pelangi Misteri',
      shortName: 'Tantangan Akhir',
      topic: 'Pola bilangan & campuran semua jurus bilangan cacah',
      guardian: 'dragon',
      guardianName: 'Naga Pelangi',
      sticker: { icon: '🏆', name: 'Piala Kapten Caca', desc: 'Pahlawan sejati Pulau Bilangan!' },
      pos: { x: 88.5, y: 57 },
      intro: 'Selamat datang di Benteng Harta Utama! Ayo raih pialamu!',
    },
  ];

  // ==================== Helpers ====================
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = (arr) => arr[randInt(0, arr.length - 1)];
  const shuffle = (arr) => {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
  const fmt = (n) => Number(n).toLocaleString('id-ID');

  // Convert number 0..99999 into natural Indonesian words
  function numberToWordsID(num) {
    const satuan = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas'];
    const helper = (n) => {
      if (n < 12) return satuan[n];
      if (n < 20) return helper(n - 10) + ' belas';
      if (n < 100) return helper(Math.floor(n / 10)) + ' puluh' + (n % 10 ? ' ' + helper(n % 10) : '');
      if (n < 200) return 'seratus' + (n % 100 ? ' ' + helper(n % 100) : '');
      if (n < 1000) return helper(Math.floor(n / 100)) + ' ratus' + (n % 100 ? ' ' + helper(n % 100) : '');
      if (n < 2000) return 'seribu' + (n % 1000 ? ' ' + helper(n % 1000) : '');
      if (n < 1000000) return helper(Math.floor(n / 1000)) + ' ribu' + (n % 1000 ? ' ' + helper(n % 1000) : '');
      return String(n);
    };
    if (num === 0) return 'nol';
    return helper(num).replace(/\s+/g, ' ').trim();
  }

  function makeNumericOptions(correct, offsets) {
    const set = new Set([correct]);
    const pool = shuffle(offsets);
    for (const off of pool) {
      if (set.size >= 4) break;
      const candidate = correct + off;
      if (candidate >= 0 && !set.has(candidate)) set.add(candidate);
    }
    let fallback = 1;
    while (set.size < 4) {
      if (!set.has(correct + fallback)) set.add(correct + fallback);
      fallback++;
    }
    const vals = shuffle([...set]);
    return {
      options: vals.map((v) => fmt(v)),
      answerIndex: vals.indexOf(correct),
    };
  }

  function buildPlaceValueHTML(num, highlightPos = -1) {
    const s = String(num).padStart(5, '0').slice(-5);
    const labels = ['Puluh Ribu', 'Ribuan', 'Ratusan', 'Puluhan', 'Satuan'];
    const digits = s.split('');
    const startIdx = num >= 10000 ? 0 : num >= 1000 ? 1 : 2;
    let html = '<div class="pv-board">';
    for (let i = startIdx; i < 5; i++) {
      const isHi = i === highlightPos;
      html += `<div class="pv-box ${isHi ? 'highlight' : ''}">
        <div class="pv-digit">${digits[i]}</div>
        <div class="pv-label">${labels[i]}</div>
      </div>`;
    }
    html += '</div>';
    return html;
  }

  // ==================== Question Generators (SD Kelas 5) ====================
  function genPlaceValueQuestion(slot) {
    const mode = slot % 4;
    if (mode === 0) {
      // Digit place value
      const d = [randInt(1, 9), randInt(1, 9), randInt(1, 9), randInt(0, 9), randInt(1, 9)];
      // ensure distinct non-zero digits at target position
      const num = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      const names = ['puluh ribuan', 'ribuan', 'ratusan', 'puluhan', 'satuan'];
      const mults = [10000, 1000, 100, 10, 1];
      const pos = pick([0, 1, 2]);
      const digit = d[pos];
      const correct = digit * mults[pos];
      const { options, answerIndex } = makeNumericOptions(correct, [
        digit * mults[Math.min(pos + 1, 4)] - correct,
        digit * mults[Math.max(pos - 1, 0)] - correct,
        mults[pos],
        -mults[pos],
        digit * 10 - correct,
        digit - correct,
        100,
        1000,
      ]);
      return {
        type: 'Nilai Tempat',
        prompt: `Pada bilangan ${fmt(num)}, berapa nilai angka ${digit} yang berada di kotak merah?`,
        visualHTML: buildPlaceValueHTML(num, pos),
        options,
        answerIndex,
        hint: `Angka ${digit} menempati nilai tempat "${names[pos]}", jadi kalikan ${digit} × ${fmt(mults[pos])}.`,
        explain: `Angka ${digit} di posisi ${names[pos]} bernilai ${fmt(correct)}!`,
      };
    }
    if (mode === 1) {
      // Decomposition
      const pr = randInt(1, 8);
      const r = randInt(1, 9);
      const ra = randInt(1, 9);
      const p = randInt(2, 9);
      const s = randInt(1, 9);
      const total = pr * 10000 + r * 1000 + ra * 100 + p * 10 + s;
      const missingChoice = pick(['ribuan', 'ratusan', 'puluhan']);
      const mapMissing = {
        ribuan: { val: r * 1000, str: `${fmt(pr * 10000)} + ❓ + ${fmt(ra * 100)} + ${p * 10} + ${s}` },
        ratusan: { val: ra * 100, str: `${fmt(pr * 10000)} + ${fmt(r * 1000)} + ❓ + ${p * 10} + ${s}` },
        puluhan: { val: p * 10, str: `${fmt(pr * 10000)} + ${fmt(r * 1000)} + ${fmt(ra * 100)} + ❓ + ${s}` },
      };
      const target = mapMissing[missingChoice];
      const { options, answerIndex } = makeNumericOptions(target.val, [100, -100, 1000, -1000, 10, -10, target.val * 9]);
      return {
        type: 'Uraian Bilangan',
        prompt: `Lengkapi bagian ❓ supaya menjadi ${fmt(total)}!`,
        visualHTML: `<div class="sequence-row"><span class="seq-gem">${target.str}</span></div>`,
        options,
        answerIndex,
        hint: `Lihat angka pada posisi ${missingChoice} di bilangan ${fmt(total)}.`,
        explain: `Bentuk panjang ${fmt(total)} memiliki nilai ${missingChoice} sebesar ${fmt(target.val)}.`,
      };
    }
    if (mode === 2) {
      // Read words -> standard number
      const pr = randInt(1, 9);
      const r = randInt(0, 9);
      const ra = randInt(1, 9);
      const p = randInt(2, 8);
      const s = randInt(1, 9);
      const num = pr * 10000 + r * 1000 + ra * 100 + p * 10 + s;
      const words = numberToWordsID(num);
      const { options, answerIndex } = makeNumericOptions(num, [900, -900, 90, -90, 1000, -1000, 100, -100]);
      return {
        type: 'Menulis Bilangan',
        prompt: `Bagaimana lambang bilangan dari "${words}"?`,
        visualHTML: '',
        options,
        answerIndex,
        hint: `Pisahkan kata "ribu" dulu: bagian depannya adalah ${pr * 10 + r} ribu!`,
        explain: `"${words}" ditulis ${fmt(num)}.`,
      };
    }
    // Composition
    const pr = randInt(2, 7);
    const r = randInt(1, 9);
    const ra = randInt(0, 9);
    const p = randInt(1, 9);
    const s = randInt(1, 9);
    const total = pr * 10000 + r * 1000 + ra * 100 + p * 10 + s;
    const { options, answerIndex } = makeNumericOptions(total, [90, -90, 900, -900, 1000, -1000, 9000]);
    return {
      type: 'Susun Bilangan',
      prompt: `Kapten Caca mengumpulkan ${pr} koin puluh ribuan, ${r} ribuan, ${ra} ratusan, ${p} puluhan, dan ${s} satuan. Berapa total koinnya?`,
      visualHTML: '',
      options,
      answerIndex,
      hint: `Gabungkan berurutan dari puluh ribuan (${pr}) sampai satuan (${s})!`,
      explain: `${fmt(pr * 10000)} + ${fmt(r * 1000)} + ${fmt(ra * 100)} + ${p * 10} + ${s} = ${fmt(total)}.`,
    };
  }

  function genCompareQuestion(slot) {
    const mode = slot % 3;
    if (mode < 2) {
      // Compare with <, =, >
      let a = randInt(12500, 95900);
      let b = a;
      const roll = randInt(0, 4);
      if (roll === 0 || roll === 1) {
        b = a + pick([10, 100, 1000, 90, 500, 1200]);
      } else if (roll === 2 || roll === 3) {
        b = a - pick([10, 100, 1000, 80, 400, 1500]);
      }
      const correctSymbol = a < b ? '<' : a > b ? '>' : '=';
      const syms = ['<', '=', '>'];
      return {
        type: 'Bandingkan Kapal',
        prompt: `Tanda apa yang tepat untuk membandingkan muatan koin kedua kapal ini?`,
        visualHTML: `
          <div class="compare-ships">
            <div class="ship-num-card">⛵ ${fmt(a)}</div>
            <div class="compare-slot">?</div>
            <div class="ship-num-card">🚢 ${fmt(b)}</div>
          </div>`,
        options: syms,
        answerIndex: syms.indexOf(correctSymbol),
        isSymbolGrid: true,
        hint: `Bandingkan angkanya dari paling kiri (puluh ribuan, lalu ribuan, ratusan, puluhan, satuan)!`,
        explain: `${fmt(a)} ${correctSymbol} ${fmt(b)} (${correctSymbol === '<' ? 'lebih kecil dari' : correctSymbol === '>' ? 'lebih besar dari' : 'sama dengan'}).`,
      };
    }
    // Order numbers smallest or largest
    const base = randInt(20, 75) * 1000;
    const nums = shuffle([
      base + randInt(10, 290),
      base + randInt(310, 690),
      base + randInt(710, 990),
      base + randInt(1100, 2400),
    ]);
    const askSmallest = randInt(0, 1) === 0;
    const target = askSmallest ? Math.min(...nums) : Math.max(...nums);
    return {
      type: askSmallest ? 'Urutan Terkecil' : 'Urutan Terbesar',
      prompt: askSmallest
        ? `Di antara keempat mutiara berikut, bilangan manakah yang PALING KECIL?`
        : `Di antara keempat mutiara berikut, bilangan manakah yang PALING BESAR?`,
      visualHTML: `<div class="sequence-row">${nums.map((n) => `<span class="seq-gem">🦪 ${fmt(n)}</span>`).join('')}</div>`,
      options: nums.map((n) => fmt(n)),
      answerIndex: nums.indexOf(target),
      hint: `Fokus pada angka ribuan dulu, lalu ratusan jika ribuannya sama!`,
      explain: `Bilangan yang paling ${askSmallest ? 'kecil' : 'besar'} adalah ${fmt(target)}.`,
    };
  }

  function genAddSubQuestion(slot) {
    const stories = [
      (a, b) => `Di peti pertama ada ${fmt(a)} koin emas, lalu ditemukan lagi ${fmt(b)} koin di bawah batu. Berapa semua koin sekarang?`,
      (a, b) => `Kapten Caca memanen ${fmt(a)} kelapa di pagi hari dan ${fmt(b)} kelapa di sore hari. Berapa total kelapanya?`,
      (a, b) => `Tim penjelajah berjalan ${fmt(a)} langkah menuju gua, lalu ${fmt(b)} langkah lagi ke pantai. Berapa total langkah mereka?`,
    ];
    const subStories = [
      (a, b) => `Kapten Caca punya ${fmt(a)} koin emas. Sebanyak ${fmt(b)} koin dipakai memperbaiki kapal. Berapa sisa koinnya?`,
      (a, b) => `Di gudang pulau ada ${fmt(a)} buah kelapa. Sebanyak ${fmt(b)} buah dikirim ke desa. Berapa kelapa yang tersisa?`,
      (a, b) => `Harta karun berisi ${fmt(a)} permata. Monyet Jenaka meminjam ${fmt(b)} permata untuk bermain. Berapa sisanya?`,
    ];

    if (slot % 2 === 0) {
      const a = randInt(12, 48) * 1000 + randInt(1, 9) * 100 + randInt(1, 8) * 10;
      const b = randInt(5, 32) * 1000 + randInt(1, 8) * 100 + randInt(1, 8) * 10;
      const ans = a + b;
      const { options, answerIndex } = makeNumericOptions(ans, [1000, -1000, 100, -100, 10, -10, 2000]);
      const isStory = slot >= 2;
      return {
        type: 'Penjumlahan',
        prompt: isStory ? pick(stories)(a, b) : `Hitung hasil penjumlahan: ${fmt(a)} + ${fmt(b)} = ...`,
        visualHTML: isStory ? '' : `<div class="sequence-row"><span class="seq-gem">${fmt(a)}</span><span class="seq-arrow">+</span><span class="seq-gem">${fmt(b)}</span><span class="seq-arrow">=</span><span class="seq-gem mystery">?</span></div>`,
        options,
        answerIndex,
        hint: `Jumlahkan dari satuan, puluhan, ratusan, ribuan, lalu puluh ribuan. Jangan lupa simpan jika ≥ 10!`,
        explain: `${fmt(a)} + ${fmt(b)} = ${fmt(ans)}.`,
      };
    }

    const b = randInt(8, 29) * 1000 + randInt(1, 7) * 100 + randInt(1, 8) * 10;
    const ans = randInt(11, 45) * 1000 + randInt(1, 8) * 100 + randInt(1, 8) * 10;
    const a = ans + b;
    const { options, answerIndex } = makeNumericOptions(ans, [1000, -1000, 100, -100, 500, -500, 10000]);
    const isStory = slot >= 3;
    return {
      type: 'Pengurangan',
      prompt: isStory ? pick(subStories)(a, b) : `Hitung hasil pengurangan: ${fmt(a)} − ${fmt(b)} = ...`,
      visualHTML: isStory ? '' : `<div class="sequence-row"><span class="seq-gem">${fmt(a)}</span><span class="seq-arrow">−</span><span class="seq-gem">${fmt(b)}</span><span class="seq-arrow">=</span><span class="seq-gem mystery">?</span></div>`,
      options,
      answerIndex,
      hint: `Kurangkan bersusun dari kanan ke kiri! Kamu juga bisa cek dengan cara: jawaban + ${fmt(b)} harus sama dengan ${fmt(a)}.`,
      explain: `${fmt(a)} − ${fmt(b)} = ${fmt(ans)}.`,
    };
  }

  function genMulDivQuestion(slot) {
    if (slot % 2 === 0) {
      // Multiplication
      const a = randInt(12, 48) * (slot >= 4 ? 10 : 1);
      const b = randInt(3, 9);
      const ans = a * b;
      const { options, answerIndex } = makeNumericOptions(ans, [b, -b, a, -a, 10, -10, 100]);
      const isStory = slot === 2;
      return {
        type: 'Perkalian',
        prompt: isStory
          ? `Ada ${b} peti kecil. Setiap peti berisi ${fmt(a)} keping emas. Berapa seluruh keping emas?`
          : `Berapa hasil dari ${fmt(a)} × ${b}?`,
        visualHTML: isStory ? '' : `<div class="sequence-row"><span class="seq-gem">${fmt(a)}</span><span class="seq-arrow">×</span><span class="seq-gem">${b}</span><span class="seq-arrow">=</span><span class="seq-gem mystery">?</span></div>`,
        options,
        answerIndex,
        hint: `Pecah angka besarnya dulu! Contoh: ${fmt(a)} = puluhan/ratusan + satuan, lalu masing-masing dikali ${b}.`,
        explain: `${fmt(a)} × ${b} = ${fmt(ans)}.`,
      };
    }
    // Division (exact)
    const divisor = randInt(3, 9);
    const quotient = randInt(12, 45) * (slot >= 3 ? 10 : 1);
    const dividend = divisor * quotient;
    const { options, answerIndex } = makeNumericOptions(quotient, [10, -10, 5, -5, 1, -1, 20]);
    const isStory = slot === 5;
    return {
      type: 'Pembagian',
      prompt: isStory
        ? `Kapten Caca membagikan ${fmt(dividend)} mutiara sama banyak ke ${divisor} teman. Berapa mutiara setiap teman?`
        : `Berapa hasil dari ${fmt(dividend)} ÷ ${divisor}?`,
      visualHTML: isStory ? '' : `<div class="sequence-row"><span class="seq-gem">${fmt(dividend)}</span><span class="seq-arrow">÷</span><span class="seq-gem">${divisor}</span><span class="seq-arrow">=</span><span class="seq-gem mystery">?</span></div>`,
      options,
      answerIndex,
      hint: `Cari bilangan yang kalau dikalikan ${divisor} hasilnya ${fmt(dividend)}!`,
      explain: `${fmt(dividend)} ÷ ${divisor} = ${fmt(quotient)}, karena ${fmt(quotient)} × ${divisor} = ${fmt(dividend)}.`,
    };
  }

  function genBossQuestion(slot) {
    if (slot === 0 || slot === 3) {
      // Number pattern
      const start = randInt(10, 60) * 100 + randInt(1, 5) * 50;
      const step = pick([150, 250, 500, 1000, 1200, 2500]);
      const seq = [start, start + step, start + step * 2, start + step * 3];
      const missingPos = slot === 0 ? 3 : 2;
      const ans = seq[missingPos];
      const { options, answerIndex } = makeNumericOptions(ans, [step, -step, 100, -100, 500, -500]);
      const row = seq
        .map((n, i) => `<span class="seq-gem ${i === missingPos ? 'mystery' : ''}">${i === missingPos ? '?' : fmt(n)}</span>`)
        .join('<span class="seq-arrow">→</span>');
      return {
        type: 'Pola Bilangan',
        prompt: `Pecahkan pola pintu Benteng Pelangi! Angka berapa yang menggantikan tanda "?"?`,
        visualHTML: `<div class="sequence-row">${row}</div>`,
        options,
        answerIndex,
        hint: `Cari selisih antara dua bilangan yang berdekatan. Setiap langkah bertambah ${fmt(step)}!`,
        explain: `Polanya selalu bertambah +${fmt(step)}, jadi bilangan yang hilang adalah ${fmt(ans)}.`,
      };
    }
    if (slot === 1) {
      // Mixed operation with brackets/order
      const a = randInt(12, 35) * 100;
      const b = randInt(3, 8);
      const c = randInt(2, 6) * 100;
      const ans = a + c * b;
      const { options, answerIndex } = makeNumericOptions(ans, [(a + c) * b - ans, c * b, 200, -200, 500, -500]);
      return {
        type: 'Operasi Campuran',
        prompt: `Hitung dengan aturan hitung: ${fmt(a)} + ${fmt(c)} × ${b} = ...`,
        visualHTML: `<div class="sequence-row"><span class="seq-gem">${fmt(a)}</span><span class="seq-arrow">+</span><span class="seq-gem">${fmt(c)} × ${b}</span></div>`,
        options,
        answerIndex,
        hint: `Ingat! Perkalian dikerjakan LEBIH DULU sebelum penjumlahan.`,
        explain: `Kerjakan ${fmt(c)} × ${b} = ${fmt(c * b)}, lalu ${fmt(a)} + ${fmt(c * b)} = ${fmt(ans)}.`,
      };
    }
    if (slot === 2) return genPlaceValueQuestion(1);
    if (slot === 4) return genAddSubQuestion(3);
    // Final story boss
    const bags = randInt(4, 7);
    const perBag = randInt(12, 25) * 10;
    const bonus = randInt(3, 9) * 50;
    const ans = bags * perBag + bonus;
    const { options, answerIndex } = makeNumericOptions(ans, [bonus, -bonus, perBag, -perBag, 100, -100]);
    return {
      type: 'Teka-Teki Bos',
      prompt: `Naga Pelangi memberi ${bags} kantong berisi masing-masing ${fmt(perBag)} koin, ditambah bonus ${fmt(bonus)} koin. Berapa total hadiahnya?`,
      visualHTML: '',
      options,
      answerIndex,
      hint: `Langkah 1: Kalikan ${bags} × ${fmt(perBag)}. Langkah 2: Tambahkan bonus ${fmt(bonus)}!`,
      explain: `${bags} × ${fmt(perBag)} = ${fmt(bags * perBag)}, lalu + ${fmt(bonus)} = ${fmt(ans)} koin!`,
    };
  }

  function generateIslandQuestions(islandId) {
    const generators = [
      genPlaceValueQuestion,
      genCompareQuestion,
      genAddSubQuestion,
      genMulDivQuestion,
      genBossQuestion,
    ];
    const gen = generators[islandId] || genPlaceValueQuestion;
    return Array.from({ length: QUESTIONS_PER_ISLAND }, (_, i) => gen(i));
  }

  // ==================== Web Audio Sound Effects ====================
  let audioCtx = null;
  function getAudioCtx() {
    if (!state.soundOn) return null;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch {
      return null;
    }
  }

  function playTone(freq, duration = 0.14, type = 'triangle', gainPeak = 0.13, delay = 0) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  const sfx = {
    click: () => playTone(520, 0.08, 'sine', 0.09),
    correct: () => {
      playTone(523.25, 0.12, 'triangle', 0.14, 0);
      playTone(659.25, 0.12, 'triangle', 0.14, 0.09);
      playTone(783.99, 0.22, 'triangle', 0.15, 0.18);
    },
    wrong: () => {
      playTone(260, 0.16, 'sine', 0.11, 0);
      playTone(215, 0.24, 'sine', 0.11, 0.12);
    },
    hint: () => {
      playTone(700, 0.1, 'sine', 0.1, 0);
      playTone(880, 0.16, 'sine', 0.1, 0.08);
    },
    fanfare: () => {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        playTone(f, i === 3 ? 0.45 : 0.14, 'triangle', 0.14, i * 0.1);
      });
    },
  };

  // ==================== Confetti Celebration ====================
  const confettiCanvas = document.getElementById('confetti-canvas');
  const confettiCtx = confettiCanvas.getContext('2d');
  let confettiPieces = [];
  let confettiRAF = null;

  function resizeConfetti() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeConfetti);
  resizeConfetti();

  function launchConfetti(count = 95) {
    const colors = ['#ff6b6b', '#ffd54f', '#4dd0e1', '#2ecc71', '#a78bfa', '#ff922b'];
    confettiPieces = Array.from({ length: count }, () => ({
      x: window.innerWidth * 0.5 + (Math.random() - 0.5) * 260,
      y: window.innerHeight * 0.35 + (Math.random() - 0.5) * 80,
      vx: (Math.random() - 0.5) * 11,
      vy: -(Math.random() * 10 + 4),
      size: Math.random() * 9 + 6,
      color: pick(colors),
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.22,
      life: 1,
    }));
    if (!confettiRAF) animateConfetti();
  }

  function animateConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiPieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28;
      p.rot += p.vrot;
      p.life -= 0.009;
      confettiCtx.save();
      confettiCtx.globalAlpha = Math.max(0, p.life);
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rot);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
      confettiCtx.restore();
    });
    confettiPieces = confettiPieces.filter((p) => p.life > 0 && p.y < confettiCanvas.height + 40);
    if (confettiPieces.length > 0) {
      confettiRAF = requestAnimationFrame(animateConfetti);
    } else {
      confettiRAF = null;
      confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  // ==================== Persistent State ====================
  function defaultState() {
    return {
      playerName: 'Kapten Kecil',
      coins: 0,
      unlockedUpTo: 0,
      stars: [0, 0, 0, 0, 0],
      stickers: [],
      soundOn: true,
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        stars: Array.isArray(parsed.stars) && parsed.stars.length === 5 ? parsed.stars : [0, 0, 0, 0, 0],
        stickers: Array.isArray(parsed.stickers) ? parsed.stickers : [],
      };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota / private mode
    }
  }

  let state = loadState();

  // Active session state
  let currentRun = null;

  // ==================== DOM References ====================
  const $ = (id) => document.getElementById(id);
  const screens = {
    title: $('screen-title'),
    map: $('screen-map'),
    game: $('screen-game'),
    result: $('screen-result'),
  };

  function showScreen(name) {
    Object.entries(screens).forEach(([key, el]) => {
      el.classList.toggle('active', key === name);
    });
    $('hud').classList.toggle('hidden', name === 'title');
    updateHUD();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateHUD() {
    const totalStars = state.stars.reduce((a, b) => a + b, 0);
    $('hud-coins').textContent = fmt(state.coins);
    $('hud-stars').textContent = `${totalStars}/15`;
    $('sound-icon').textContent = state.soundOn ? '🔊' : '🔇';

    const streakPill = $('hud-streak-pill');
    if (currentRun && screens.game.classList.contains('active') && currentRun.streak >= 2) {
      streakPill.classList.remove('hidden');
      $('hud-streak').textContent = `${currentRun.streak}x`;
    } else {
      streakPill.classList.add('hidden');
    }
  }

  // ==================== Title Screen ====================
  function initTitleScreen() {
    $('hero-mascot').innerHTML = getCaptainSVG('happy');
    if (state.playerName && state.playerName !== 'Kapten Kecil') {
      $('player-name-input').value = state.playerName;
    }
    const totalStars = state.stars.reduce((a, b) => a + b, 0);
    if (totalStars > 0 || state.coins > 0) {
      $('title-progress-preview').textContent =
        `Progres tersimpan: ⭐ ${totalStars}/15 • 🪙 ${fmt(state.coins)} • 💎 ${state.stickers.length}/5 Stiker`;
    } else {
      $('title-progress-preview').textContent = '✨ Siap mengumpulkan 5 stiker harta karun pertamamu?';
    }
  }

  // ==================== Treasure Map Screen ====================
  function renderMap() {
    $('map-player-name').textContent = state.playerName || 'Kapten Kecil';
    const container = $('island-nodes');
    container.innerHTML = '';

    ISLANDS.forEach((isl) => {
      const unlocked = isl.id <= state.unlockedUpTo;
      const isCurrent = isl.id === state.unlockedUpTo;
      const starCount = state.stars[isl.id] || 0;
      const starIcons = '⭐'.repeat(starCount) + '☆'.repeat(3 - starCount);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `island-node ${isl.theme} ${unlocked ? '' : 'locked'} ${isCurrent ? 'current' : ''}`;
      btn.style.left = `${isl.pos.x}%`;
      btn.style.top = `${isl.pos.y}%`;
      btn.setAttribute('aria-label', unlocked ? `Mainkan ${isl.name}` : `${isl.name} masih terkunci`);
      btn.innerHTML = `
        <div class="island-disc">
          <span class="island-num">${isl.id + 1}</span>
          <span>${isl.emoji}</span>
          ${unlocked ? '' : '<span class="island-lock">🔒</span>'}
        </div>
        <div class="island-label">
          <div class="island-label-name">${isl.shortName}</div>
          <div class="island-label-stars">${unlocked ? starIcons : 'Terkunci'}</div>
        </div>
      `;

      btn.addEventListener('click', () => {
        if (!unlocked) {
          sfx.wrong();
          return;
        }
        sfx.click();
        startIsland(isl.id);
      });

      container.appendChild(btn);
    });

    // Position boat above latest unlocked island
    const boatIsland = ISLANDS[Math.min(state.unlockedUpTo, ISLANDS.length - 1)];
    const boat = $('map-boat');
    boat.style.left = `${boatIsland.pos.x}%`;
    boat.style.top = `${boatIsland.pos.y}%`;

    // Sticker strip preview
    const strip = $('sticker-strip');
    strip.innerHTML =
      `<span class="strip-label">Stiker:</span>` +
      ISLANDS.map((isl) => {
        const has = state.stickers.includes(isl.id);
        return `<span class="strip-badge ${has ? '' : 'locked'}" title="${has ? isl.sticker.name : 'Belum terbuka'}">${isl.sticker.icon}</span>`;
      }).join('');

    showScreen('map');
  }

  // ==================== Gameplay Stage ====================
  function startIsland(islandId) {
    const isl = ISLANDS[islandId];
    currentRun = {
      islandId,
      questions: generateIslandQuestions(islandId),
      index: 0,
      hearts: MAX_HEARTS,
      hintsLeft: MAX_HINTS,
      correctCount: 0,
      coinsEarned: 0,
      streak: 0,
      bestStreak: 0,
      answered: false,
      failedOut: false,
    };

    $('stage-emoji').textContent = isl.emoji;
    $('stage-name').textContent = isl.name;
    $('stage-topic').textContent = isl.topic;
    $('guardian-svg').innerHTML = getGuardianSVG(isl.guardian);
    $('guardian-name').textContent = isl.guardianName;
    $('mascot-game').innerHTML = getCaptainSVG('happy');
    $('captain-bubble').textContent = isl.intro;

    renderHearts();
    showScreen('game');
    renderQuestion();
  }

  function renderHearts() {
    const box = $('hearts-box');
    box.innerHTML = Array.from({ length: MAX_HEARTS }, (_, i) => {
      const alive = i < currentRun.hearts;
      return `<span class="heart-item ${alive ? '' : 'lost'}" aria-hidden="true">❤️</span>`;
    }).join('');
  }

  function renderQuestion() {
    const q = currentRun.questions[currentRun.index];
    currentRun.answered = false;

    const qNum = currentRun.index + 1;
    $('question-counter').textContent = `${qNum} / ${QUESTIONS_PER_ISLAND}`;
    const pct = Math.round((qNum / QUESTIONS_PER_ISLAND) * 100);
    $('progress-fill').style.width = `${pct}%`;
    $('progress-ship').style.left = `${pct}%`;

    $('question-type-pill').textContent = q.type;
    const bonusCoins = currentRun.streak >= 2 ? 30 : 20;
    $('question-reward-pill').textContent = `+${bonusCoins} 🪙`;

    const visual = $('question-visual');
    if (q.visualHTML) {
      visual.innerHTML = q.visualHTML;
      visual.classList.remove('hidden');
    } else {
      visual.innerHTML = '';
      visual.classList.add('hidden');
    }

    $('question-text').textContent = q.prompt;
    $('hint-box').classList.add('hidden');
    $('feedback-box').classList.add('hidden');

    const hintBtn = $('btn-hint');
    $('hint-count').textContent = currentRun.hintsLeft;
    hintBtn.disabled = currentRun.hintsLeft <= 0;

    $('mascot-game').innerHTML = getCaptainSVG('happy');
    $('mascot-game').className = 'mascot-mini';

    const grid = $('options-grid');
    grid.className = `options-grid ${q.isSymbolGrid ? 'cols-3' : ''}`;
    grid.innerHTML = '';

    q.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `option-btn ${q.isSymbolGrid ? 'big-symbol' : ''}`;
      btn.dataset.idx = idx;
      btn.innerHTML = `<span class="opt-key">${idx + 1}</span><span>${optText}</span>`;
      btn.addEventListener('click', () => handleAnswer(idx));
      grid.appendChild(btn);
    });

    updateHUD();
  }

  function handleAnswer(selectedIdx) {
    if (!currentRun || currentRun.answered) return;
    currentRun.answered = true;

    const q = currentRun.questions[currentRun.index];
    const isCorrect = selectedIdx === q.answerIndex;
    const optionButtons = [...document.querySelectorAll('#options-grid .option-btn')];

    optionButtons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answerIndex) {
        btn.classList.add('correct');
      } else if (idx === selectedIdx && !isCorrect) {
        btn.classList.add('wrong');
      } else {
        btn.classList.add('dimmed');
      }
    });

    // If comparison question, fill the `?` slot with the real symbol!
    const slotEl = document.querySelector('.compare-slot');
    if (slotEl) slotEl.textContent = q.options[q.answerIndex];

    const fb = $('feedback-box');
    const mascotEl = $('mascot-game');
    fb.classList.remove('hidden', 'good', 'bad');

    if (isCorrect) {
      sfx.correct();
      currentRun.correctCount++;
      currentRun.streak++;
      if (currentRun.streak > currentRun.bestStreak) currentRun.bestStreak = currentRun.streak;
      const reward = currentRun.streak >= 2 ? 30 : 20;
      currentRun.coinsEarned += reward;
      state.coins += reward;
      saveState();

      const praises = ['Hebat sekali! 🌟', 'Jitu banget, Kapten! ⚓', 'Keren, jawabanmu tepat! 🎉', 'Brilian! Peti makin dekat! 💎'];
      fb.classList.add('good');
      $('feedback-emoji').textContent = '🎉';
      $('feedback-title').textContent = `${pick(praises)} (+${reward} 🪙)`;
      $('feedback-explain').textContent = q.explain;

      mascotEl.innerHTML = getCaptainSVG('celebrate');
      mascotEl.className = 'mascot-mini mascot-happy';
      $('captain-bubble').textContent =
        currentRun.streak >= 3 ? `Wohoo! Kombo ${currentRun.streak}x! Keren banget!` : 'Yeay! Kita selangkah lebih dekat ke harta karun!';
    } else {
      sfx.wrong();
      currentRun.hearts = Math.max(0, currentRun.hearts - 1);
      currentRun.streak = 0;
      renderHearts();

      fb.classList.add('bad');
      $('feedback-emoji').textContent = '🤗';
      $('feedback-title').textContent = 'Hampir benar! Yuk kita lihat caranya:';
      $('feedback-explain').textContent = q.explain;

      mascotEl.innerHTML = getCaptainSVG('oops');
      mascotEl.className = 'mascot-mini mascot-sad';
      $('captain-bubble').textContent = 'Tenang, nggak apa-apa! Salah itu bikin kita makin pintar!';
    }

    $('btn-hint').disabled = true;
    const nextBtn = $('btn-next');
    if (currentRun.hearts <= 0) {
      currentRun.failedOut = true;
      nextBtn.textContent = 'Lihat Hasil 🏁';
    } else if (currentRun.index >= QUESTIONS_PER_ISLAND - 1) {
      nextBtn.textContent = 'Buka Peti Harta! 🎁';
    } else {
      nextBtn.textContent = 'Lanjut ➡️';
    }

    updateHUD();
  }

  function nextStep() {
    if (!currentRun) return;
    sfx.click();
    if (currentRun.failedOut || currentRun.index >= QUESTIONS_PER_ISLAND - 1) {
      finishIsland();
      return;
    }
    currentRun.index++;
    renderQuestion();
  }

  function useHint() {
    if (!currentRun || currentRun.answered || currentRun.hintsLeft <= 0) return;
    const q = currentRun.questions[currentRun.index];
    currentRun.hintsLeft--;
    sfx.hint();
    $('hint-count').textContent = currentRun.hintsLeft;
    $('hint-text').textContent = q.hint;
    $('hint-box').classList.remove('hidden');
    $('btn-hint').disabled = true;
    $('captain-bubble').textContent = 'Piko sudah membisikkan petunjuknya! Baca baik-baik ya!';
  }

  // ==================== Result / Treasure Chest Screen ====================
  function finishIsland() {
    const isl = ISLANDS[currentRun.islandId];
    const ratio = currentRun.correctCount / QUESTIONS_PER_ISLAND;
    let earnedStars = 0;
    if (!currentRun.failedOut) {
      if (currentRun.correctCount === QUESTIONS_PER_ISLAND) earnedStars = 3;
      else if (ratio >= 0.66) earnedStars = 2;
      else earnedStars = 1;
    }

    let gotNewSticker = false;
    if (earnedStars > 0) {
      sfx.fanfare();
      launchConfetti(earnedStars === 3 ? 130 : 85);

      if (earnedStars > (state.stars[isl.id] || 0)) {
        state.stars[isl.id] = earnedStars;
      }
      // Bonus chest coins!
      const chestBonus = earnedStars * 25;
      currentRun.coinsEarned += chestBonus;
      state.coins += chestBonus;

      if (!state.stickers.includes(isl.id)) {
        state.stickers.push(isl.id);
        gotNewSticker = true;
      }
      if (isl.id === state.unlockedUpTo && state.unlockedUpTo < ISLANDS.length - 1) {
        state.unlockedUpTo = isl.id + 1;
      }
      saveState();
    } else {
      sfx.wrong();
    }

    $('result-chest-svg').innerHTML = getChestSVG(earnedStars > 0);
    $('result-stars').textContent = earnedStars > 0 ? '⭐'.repeat(earnedStars) + '☆'.repeat(3 - earnedStars) : '☆☆☆';
    $('res-correct').textContent = `${currentRun.correctCount}/${QUESTIONS_PER_ISLAND}`;
    $('res-coins').textContent = `+${currentRun.coinsEarned}`;
    $('res-streak').textContent = `${currentRun.bestStreak}x`;

    if (earnedStars === 3) {
      $('result-badge').textContent = '🏆 Sempurna di ' + isl.name + '!';
      $('result-title').textContent = 'Horeee! Harta Karun Melimpah!';
      $('result-subtitle').textContent = `Luar biasa, ${state.playerName}! Kamu berhasil meraih 3 bintang penuh!`;
    } else if (earnedStars > 0) {
      $('result-badge').textContent = '🎉 ' + isl.name + ' Terbuka!';
      $('result-title').textContent = 'Mantap! Peti Harta Terbuka!';
      $('result-subtitle').textContent = `Hebat, ${state.playerName}! Main lagi kapan saja untuk mengejar 3 bintang!`;
    } else {
      $('result-badge').textContent = '💪 Jangan Menyerah!';
      $('result-title').textContent = 'Peti Hampir Terbuka!';
      $('result-subtitle').textContent = `Semangat, ${state.playerName}! Hati sudah habis, yuk coba berlayar lagi dengan lebih teliti!`;
    }

    const banner = $('new-sticker-banner');
    if (gotNewSticker) {
      banner.classList.remove('hidden');
      $('new-sticker-icon').textContent = isl.sticker.icon;
      $('new-sticker-name').textContent = isl.sticker.name;
    } else {
      banner.classList.add('hidden');
    }

    const nextIslandBtn = $('btn-next-island');
    if (earnedStars > 0 && isl.id < ISLANDS.length - 1) {
      nextIslandBtn.classList.remove('hidden');
      nextIslandBtn.dataset.targetId = isl.id + 1;
    } else {
      nextIslandBtn.classList.add('hidden');
    }

    showScreen('result');
  }

  // ==================== Modals ====================
  function openModal(id) {
    sfx.click();
    if (id === 'modal-stickers') renderStickersModal();
    $(id).classList.remove('hidden');
  }

  function closeModal(id) {
    sfx.click();
    $(id).classList.add('hidden');
  }

  function renderStickersModal() {
    const grid = $('stickers-grid');
    grid.innerHTML = ISLANDS.map((isl) => {
      const unlocked = state.stickers.includes(isl.id);
      return `
        <div class="sticker-card ${unlocked ? '' : 'locked'}">
          <div class="sticker-card-icon">${unlocked ? isl.sticker.icon : '🔒'}</div>
          <div class="sticker-card-name">${unlocked ? isl.sticker.name : 'Harta Rahasia'}</div>
          <div class="sticker-card-desc">${isl.sticker.desc}</div>
        </div>
      `;
    }).join('');
    $('collection-summary').textContent =
      `Koleksi terkumpul: ${state.stickers.length} / ${ISLANDS.length} stiker • Total koin: ${fmt(state.coins)} 🪙`;
  }

  // ==================== Event Bindings ====================
  $('btn-start').addEventListener('click', () => {
    const val = $('player-name-input').value.trim();
    if (val) {
      state.playerName = val;
      saveState();
    }
    sfx.fanfare();
    renderMap();
  });

  $('player-name-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') $('btn-start').click();
  });

  $('btn-home').addEventListener('click', () => {
    sfx.click();
    renderMap();
  });

  $('btn-sound').addEventListener('click', () => {
    state.soundOn = !state.soundOn;
    saveState();
    updateHUD();
    if (state.soundOn) sfx.click();
  });

  $('btn-stickers').addEventListener('click', () => openModal('modal-stickers'));
  $('btn-open-guide').addEventListener('click', () => openModal('modal-guide'));
  $('btn-map-guide').addEventListener('click', () => openModal('modal-guide'));
  $('btn-reset-progress').addEventListener('click', () => openModal('modal-reset'));

  $('btn-confirm-reset').addEventListener('click', () => {
    const prevName = state.playerName;
    const prevSound = state.soundOn;
    state = { ...defaultState(), playerName: prevName, soundOn: prevSound };
    saveState();
    closeModal('modal-reset');
    initTitleScreen();
    renderMap();
  });

  $('btn-hint').addEventListener('click', useHint);
  $('btn-next').addEventListener('click', nextStep);

  $('btn-retry').addEventListener('click', () => {
    sfx.click();
    if (currentRun) startIsland(currentRun.islandId);
  });

  $('btn-back-map').addEventListener('click', () => {
    sfx.click();
    renderMap();
  });

  $('btn-next-island').addEventListener('click', (e) => {
    sfx.click();
    const target = Number(e.currentTarget.dataset.targetId);
    startIsland(target);
  });

  // Close buttons & backdrops for all modals
  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', () => closeModal(el.dataset.closeModal));
  });

  // Keyboard shortcuts during gameplay
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal:not(.hidden)').forEach((m) => m.classList.add('hidden'));
      return;
    }
    if (!screens.game.classList.contains('active') || !currentRun) return;
    if (!currentRun.answered && ['1', '2', '3', '4'].includes(e.key)) {
      const idx = Number(e.key) - 1;
      const q = currentRun.questions[currentRun.index];
      if (idx < q.options.length) handleAnswer(idx);
    } else if (currentRun.answered && e.key === 'Enter') {
      nextStep();
    }
  });

  // Boot!
  initTitleScreen();
})();
