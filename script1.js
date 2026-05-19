// ============================================================
// TAROT APP - script1.js
// Alur: Opening → Input → Loading (animasi 3 kartu) → Result
// ============================================================


// ============================================================
// VARIABEL GLOBAL
// ============================================================
let currentSlide  = 0;   // Indeks kartu carousel yang sedang tampil
let currentLibIndex = 0; // Indeks kartu library yang sedang tampil
let filteredCards = [];  // Kartu yang sedang difilter di library
const DEV_PIN = "1234";  // PIN developer


// ============================================================
// HELPER: Tampilkan satu layar, sembunyikan semua yang lain
// ============================================================
function showScreen(screenId) {
    const screens = [
        "opening",
        "libraryScreen",
        "inputScreen",
        "loadingScreen",
        "resultScreen"
    ];
    screens.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        // Gunakan flex untuk layar yang membutuhkannya, none untuk sisanya
        el.style.display = (id === screenId) ? "flex" : "none";
    });
}


// ============================================================
// 1. NAVIGASI UTAMA
// ============================================================

// Tombol PLAY di opening → buka layar input
function openInput() {
    showScreen("inputScreen");
}

// Tombol ← Kembali (dari input atau result) → kembali ke opening & reset
function backToOpening() {
    // Reset semua field input
    const fields = ["userName", "day", "month", "year", "daySelect"];
    fields.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = "";
    });

    // Reset carousel
    currentSlide = 0;
    const track = document.getElementById("slidesTrack");
    if (track) track.innerHTML = "";

    // Reset data user
    window.userData = null;

    showScreen("opening");
}


// ============================================================
// 2. POPUP (HOW TO PLAY & PIN DEVELOPER)
// ============================================================

function alertSettings() {
    alert("Fitur settings masih dalam pengembangan... 🔧");
}

function openHowToPlay() {
    document.getElementById("popupContent").innerHTML = `
        <h2 style="font-family:'Times New Roman',serif; letter-spacing:2px;">CARA BERMAIN</h2>
        <br>
        <p style="font-size:14px; line-height:2; text-align:left;">
            🃏 &nbsp;<b>1.</b> Tekan tombol <b>PLAY</b><br>
            ✍️ &nbsp;<b>2.</b> Isi Nama, Tanggal Lahir & Hari<br>
            ✨ &nbsp;<b>3.</b> Tekan <b>READY</b><br>
            🔮 &nbsp;<b>4.</b> Tunggu ramalan kartu tarotmu!<br>
            👆 &nbsp;<b>5.</b> Geser kartu untuk melihat ketiganya
        </p>
    `;
    document.getElementById("popupOverlay").style.display = "flex";
}

function openPinModal() {
    document.getElementById("popupContent").innerHTML = `
        <h2 style="font-family:'Times New Roman',serif; letter-spacing:2px;">VERIFIKASI</h2>
        <p>Masukkan PIN Developer</p>
        <input type="password" id="pinInput" class="pin-input" maxlength="4" placeholder="••••"
               onkeydown="if(event.key==='Enter') checkPin()">
        <br><br>
        <button class="readyButton" onclick="checkPin()" style="font-size:15px; padding:12px 25px;">
            MASUK
        </button>
    `;
    document.getElementById("popupOverlay").style.display = "flex";
    setTimeout(() => document.getElementById("pinInput")?.focus(), 100);
}

function checkPin() {
    const input = document.getElementById("pinInput")?.value;
    if (input === DEV_PIN) {
        document.getElementById("popupContent").innerHTML = `
            <h2 style="font-family:'Times New Roman',serif;">DEVELOPER</h2>
            <br>
            <img src="haris.jpg" alt="Dev"
                 style="width:100px;height:100px;object-fit:cover;border-radius:50%;margin-bottom:12px;border:2px solid white;">
            <p><strong>Heiji Akirano (Haris Arrizal)</strong><br>
               <span style="opacity:0.7;font-size:13px;">Web eksperimen tarot 🔮</span></p>
        `;
    } else {
        alert("❌ PIN SALAH!");
        closePopup();
    }
}

function closePopup() {
    document.getElementById("popupOverlay").style.display = "none";
}


// ============================================================
// 3. LIBRARY SYSTEM
// ============================================================

function openLibrary() {
    document.getElementById("opening").style.display = "none";
    document.getElementById("libraryScreen").style.display = "flex";
    // Default tampilkan Major Arcana
    document.getElementById("libCategorySelect").value = "major";
    changeCategory();
}

function closeLibrary() {
    document.getElementById("libraryScreen").style.display = "none";
    document.getElementById("opening").style.display = "flex";
}

function changeCategory() {
    const category = document.getElementById("libCategorySelect").value;
    const singleView  = document.getElementById("libSingleView");
    const infoBox     = document.getElementById("libInfoBox");
    const viewAllMode = document.getElementById("libViewAllMode");
    const majorIcon   = document.getElementById("libMajorIcon");

    currentLibIndex = 0;

    if (category === "all") {
        singleView.style.display  = "none";
        infoBox.style.display     = "none";
        viewAllMode.style.display = "grid";
        majorIcon.style.display   = "none";
        renderViewAll();
    } else {
        singleView.style.display  = "flex";
        infoBox.style.display     = "block";
        viewAllMode.style.display = "none";
        majorIcon.style.display   = (category === "major") ? "block" : "none";

        filteredCards = allCardsData.filter(card => card.category === category);
        updateLibraryDropdown();
        updateLibraryDisplay();
    }
}

function updateLibraryDropdown() {
    const select = document.getElementById("libCardSelect");
    select.innerHTML = "";
    filteredCards.forEach((card, i) => {
        const option = document.createElement("option");
        option.value = i;
        option.text  = `${card.title} - ${card.id}`;
        select.appendChild(option);
    });
}

function selectCardFromDropdown() {
    const val = document.getElementById("libCardSelect").value;
    if (val === "") return;
    currentLibIndex = parseInt(val);
    updateLibraryDisplay();
}

function updateLibraryDisplay() {
    if (!filteredCards.length) return;
    const card = filteredCards[currentLibIndex];

    document.getElementById("libMainImage").src            = card.image;
    document.getElementById("libCardLabel").textContent    = `- ${card.title} -`;
    document.getElementById("libCardNumber").textContent   = convertToRoman(card.id);
    document.getElementById("libInfoTitle").textContent    = card.title;
    document.getElementById("libInfoRole").textContent     = card.role;
    document.getElementById("libInfoProphecy").innerHTML   =
        `<strong>Ramalan:</strong> ${card.prophecy}`;
    document.getElementById("libCardSelect").value         = currentLibIndex;
}

function nextLibCard() {
    currentLibIndex = (currentLibIndex + 1) % filteredCards.length;
    updateLibraryDisplay();
}

function prevLibCard() {
    currentLibIndex = (currentLibIndex - 1 + filteredCards.length) % filteredCards.length;
    updateLibraryDisplay();
}

function renderViewAll() {
    const container = document.getElementById("libViewAllMode");
    container.innerHTML = "";
    allCardsData.forEach(card => {
        const img       = document.createElement("img");
        img.src         = card.image;
        img.className   = "lib-grid-img";
        img.alt         = card.title;
        img.title       = card.title;
        img.onclick     = () => {
            document.getElementById("libCategorySelect").value = card.category;
            changeCategory();
            // Setelah changeCategory, cari index kartu yang diklik
            currentLibIndex = filteredCards.findIndex(c => c.id === card.id);
            updateLibraryDisplay();
        };
        container.appendChild(img);
    });
}

// Konversi angka ke romawi (untuk label nomor kartu di library)
function convertToRoman(num) {
    if (!num || num <= 0) return "0";
    const map = {
        M:1000, CM:900, D:500, CD:400,
        C:100,  XC:90,  L:50,  XL:40,
        X:10,   IX:9,   V:5,   IV:4,  I:1
    };
    let result = "";
    for (const key in map) {
        while (num >= map[key]) {
            result += key;
            num    -= map[key];
        }
    }
    return result;
}


// ============================================================
// 4. MAIN FLOW — INPUT → LOADING → RESULT
// ============================================================

// Dipanggil oleh tombol "Ready ✨" di layar input
function processInput() {
    const nameEl  = document.getElementById("userName");
    const dayEl   = document.getElementById("day");
    const monthEl = document.getElementById("month");
    const yearEl  = document.getElementById("year");
    const dowEl   = document.getElementById("daySelect"); // Senin, Selasa, dst

    const name      = nameEl?.value.trim();
    const day       = dayEl?.value.trim();
    const month     = monthEl?.value.trim();
    const year      = yearEl?.value.trim();
    const dayOfWeek = dowEl?.value;

    // --- Validasi ---
    if (!name) {
        alert("✨ Isi namamu dulu ya!");
        nameEl.focus();
        return;
    }
    if (!day || parseInt(day) < 1 || parseInt(day) > 31) {
        alert("📅 Isi tanggal lahir yang valid (1–31)!");
        dayEl.focus();
        return;
    }
    if (!month || parseInt(month) < 1 || parseInt(month) > 12) {
        alert("📅 Isi bulan lahir yang valid (1–12)!");
        monthEl.focus();
        return;
    }
    if (!year) {
        alert("📅 Isi tahun lahirmu!");
        yearEl.focus();
        return;
    }
    if (!dayOfWeek) {
        alert("📅 Pilih hari ini hari apa!");
        dowEl.focus();
        return;
    }

    // --- Simpan data user ke global ---
    window.userData = {
        name:       name,
        day:        parseInt(day),
        month:      parseInt(month),       // dipakai untuk zodiacCombos
        year:       parseInt(year),
        dayOfWeek:  dayOfWeek              // dipakai untuk dayCombos
    };

    console.log("📋 Data user:", window.userData);

    // Mulai loading
    startLoading();
}

// Tampilkan layar loading, jalankan animasi teks, lalu panggil showResult
function startLoading() {
    showScreen("loadingScreen");

    const loadingText = document.querySelector(".loadingText");
    const { name } = window.userData;

    const phrases = [
        `Membaca takdir ${name}...`,
        "Membuka lembaran bintang...",
        "Menyusun kartu untukmu...",
        "Menghubungkan energi...",
        "Sebentar lagi terungkap..."
    ];

    let i = 0;

    // Ganti teks setiap 800ms
    const textInterval = setInterval(() => {
        if (loadingText) {
            loadingText.textContent = phrases[i % phrases.length];
        }
        i++;
    }, 800);

    // Setelah 4 detik → tampilkan hasil
    setTimeout(() => {
        clearInterval(textInterval);
        showResult();
    }, 4000);
}

// Hitung kartu yang akan dikeluarkan berdasarkan data user
function showResult() {
    try {
        const { name, month, dayOfWeek } = window.userData;

        // --- 1. Cari key alphabet dari huruf pertama nama ---
        const firstLetter = name.charAt(0).toUpperCase();
        const alphaKey = Object.keys(alphaCombos).find(key =>
            key.includes(firstLetter)
        ) || "ABD"; // Fallback ke "ABD" jika huruf tidak ditemukan

        // --- 2. Buat monthKey dua digit: 1 → "01", 12 → "12" ---
        const monthKey = String(month).padStart(2, "0");

        // --- 3. Validasi key sebelum gacha ---
        const dayPool    = dayCombos[dayOfWeek];
        const zodiacPool = zodiacCombos[monthKey];
        const alphaPool  = alphaCombos[alphaKey];

        if (!dayPool || !zodiacPool || !alphaPool) {
            console.error("Pool kosong!", { dayOfWeek, monthKey, alphaKey });
            alert("❌ Data kombinasi tidak ditemukan. Coba lagi!");
            backToOpening();
            return;
        }

        // --- 4. Gacha: ambil 1 ID dari masing-masing pool ---
        const ids = [
            gacha(dayPool),    // dari hari
            gacha(zodiacPool), // dari bulan
            gacha(alphaPool)   // dari huruf pertama nama
        ];

        console.log("🎴 ID kartu terpilih:", ids);

        // --- 5. Temukan data kartu berdasarkan ID ---
        const cards = ids
            .map(id => allCardsData.find(c => c.id === id))
            .filter(Boolean); // Hapus null jika ID tidak ditemukan

        if (cards.length === 0) {
            alert("❌ Kartu tidak ditemukan! Cek data_kartu.js.");
            backToOpening();
            return;
        }

        renderFinalUI(cards);

    } catch (err) {
        console.error("Error di showResult():", err);
        alert("❌ Terjadi kesalahan. Coba lagi!");
        backToOpening();
    }
}

// Render kartu hasil ke dalam carousel
function renderFinalUI(cards) {
    showScreen("resultScreen");

    const track = document.getElementById("slidesTrack");

    // Atur lebar slides sesuai jumlah kartu yang keluar (bisa 2 atau 3)
    const count = cards.length;
    const slidesEl = document.querySelector(".slides");
    if (slidesEl) slidesEl.style.width = `${count * 100}%`;

    track.innerHTML = cards.map(card => `
        <div class="card-result-item" style="width:${100 / count}%;">
            <div class="card-img-wrapper">
                <img class="card-img-result" src="${card.image}" alt="${card.title}">
            </div>
            <div class="card-text-content">
                <div class="card-name-large">${card.title}</div>
                <hr class="white-line">
                <div style="color:#c026d3; font-weight:bold; font-size:0.88em; margin-bottom:6px;">
                    ${card.role}
                </div>
                <div class="card-bottom-section">
                    <p><strong>Ramalan:</strong> ${card.prophecy}</p>
                    <p style="font-style:italic; color:#ffcc00;">
                        <strong>⚠ Peringatan:</strong> ${card.warning}
                    </p>
                </div>
            </div>
        </div>
    `).join("");

    // Reset posisi carousel ke kartu pertama
    currentSlide = 0;
    updateSlide(count);
}


// ============================================================
// 5. CAROUSEL (SLIDER HASIL)
// ============================================================

function updateSlide(total) {
    // Hitung total dari DOM jika tidak dipass
    const count = total || document.querySelectorAll(".card-result-item").length || 3;
    const track = document.getElementById("slidesTrack");
    if (track) {
        track.style.transform = `translateX(-${currentSlide * (100 / count)}%)`;
    }
}

function nextSlide() {
    const count = document.querySelectorAll(".card-result-item").length || 3;
    currentSlide = (currentSlide + 1) % count;
    updateSlide(count);
}

function prevSlide() {
    const count = document.querySelectorAll(".card-result-item").length || 3;
    currentSlide = (currentSlide - 1 + count) % count;
    updateSlide(count);
}


// ============================================================
// 6. UTILITY
// ============================================================

// Gacha: ambil 1 elemen random dari array
function gacha(arr) {
    if (!arr || arr.length === 0) return null;
    return arr[Math.floor(Math.random() * arr.length)];
}


// ============================================================
// INIT
// ============================================================
console.log("🔮 Tarot App siap!");