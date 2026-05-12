const db = {
    // ==== IQRA 1 ====
    "iqra1-dasar": [
        { a: "ا", l: "alif" }, { a: "ب", l: "ba" }, { a: "ت", l: "ta" }, { a: "ث", l: "tsa" },
        { a: "ج", l: "jim" }, { a: "ح", l: "ha" }, { a: "خ", l: "kha(o)" }, { a: "د", l: "dal" },
        { a: "ذ", l: "dzal" }, { a: "ر", l: "ra" }, { a: "ز", l: "zai" }, { a: "س", l: "sin" },
        { a: "ش", l: "syin" }, { a: "ص", l: "shad" }, { a: "ض", l: "dhad" }, { a: "ط", l: "tha" },
        { a: "ظ", l: "zha(o)" }, { a: "ع", l: "'ain" }, { a: "غ", l: "ghain" }, { a: "ف", l: "fa" },
        { a: "ق", l: "qaf" }, { a: "ك", l: "kaf" }, { a: "ل", l: "lam" }, { a: "م", l: "mim" },
        { a: "ن", l: "nun" }, { a: "و", l: "wawu" }, { a: "ه", l: "ha" }, { a: "ء", l: "hamzah" }, { a: "ي", l: "ya" }
    ],
    "iqra1-fathah": [
        { a: "اَ", l: "a" }, { a: "بَ", l: "ba" }, { a: "تَ", l: "ta" }, { a: "ثَ", l: "tsa" },
        { a: "جَ", l: "ja" }, { a: "حَ", l: "ha" }, { a: "خَ", l: "kha(o)" }, { a: "دَ", l: "da" },
        { a: "ذَ", l: "dza" }, { a: "رَ", l: "ra" }, { a: "زَ", l: "za" }, { a: "سَ", l: "sa" },
        { a: "شَ", l: "sya" }, { a: "صَ", l: "sha" }, { a: "ضَ", l: "dha(o)" }, { a: "طَ", l: "tha" },
        { a: "ظَ", l: "zha(o)" }, { a: "عَ", l: "'a" }, { a: "غَ", l: "gha(o)" }, { a: "فَ", l: "fa" },
        { a: "قَ", l: "qa" }, { a: "كَ", l: "ka" }, { a: "لَ", l: "la" }, { a: "مَ", l: "ma" },
        { a: "نَ", l: "na" }, { a: "وَ", l: "wa" }, { a: "هَ", l: "ha" }, { a: "يَ", l: "ya" }
    ],
    "iqra1-kasrah": [
        { a: "اِ", l: "i" }, { a: "بِ", l: "bi" }, { a: "تِ", l: "ti" }, { a: "ثِ", l: "tsi" },
        { a: "جِ", l: "ji" }, { a: "حِ", l: "hi" }, { a: "خِ", l: "khi" }, { a: "دِ", l: "di" },
        { a: "ذِ", l: "dzi" }, { a: "رِ", l: "ri" }, { a: "زِ", l: "zi" }, { a: "سِ", l: "si" },
        { a: "شِ", l: "syi" }, { a: "صِ", l: "shi" }, { a: "ضِ", l: "dhi" }, { a: "طِ", l: "thi" },
        { a: "ظِ", l: "zhi" }, { a: "عِ", l: "'i" }, { a: "غِ", l: "ghi" }, { a: "فِ", l: "fi" },
        { a: "قِ", l: "qi" }, { a: "كِ", l: "ki" }, { a: "لِ", l: "li" }, { a: "مِ", l: "mi" },
        { a: "نِ", l: "ni" }, { a: "وِ", l: "wi" }, { a: "هِ", l: "hi" }, { a: "يِ", l: "yi" }
    ],
    "iqra1-dhammah": [
        { a: "اُ", l: "u" }, { a: "بُ", l: "bu" }, { a: "تُ", l: "tu" }, { a: "ثُ", l: "tsu" },
        { a: "جُ", l: "ju" }, { a: "حُ", l: "hu" }, { a: "خُ", l: "khu" }, { a: "دُ", l: "du" },
        { a: "ذُ", l: "dzu" }, { a: "رُ", l: "ru" }, { a: "زُ", l: "zu" }, { a: "سُ", l: "su" },
        { a: "شُ", l: "syu" }, { a: "صُ", l: "shu" }, { a: "ضُ", l: "dhu" }, { a: "طُ", l: "thu" },
        { a: "ظُ", l: "zhu" }, { a: "عُ", l: "'u" }, { a: "غُ", l: "ghu" }, { a: "فُ", l: "fu" },
        { a: "قُ", l: "qu" }, { a: "كُ", l: "ku" }, { a: "لُ", l: "lu" }, { a: "مُ", l: "mu" },
        { a: "نُ", l: "nu" }, { a: "وُ", l: "wu" }, { a: "هُ", l: "hu" }, { a: "يُ", l: "yu" }
    ],
    
    // ==== IQRA 2 ====
    "iqra2-fathah": [
        { a: "بَتَ", l: "bata" }, { a: "سَبَ", l: "saba" }, { a: "جَحَ", l: "jaha" }, { a: "خَلَ", l: "khala" },
        { a: "صَدَ", l: "shada" }, { a: "ضَرَ", l: "dhara" }, { a: "عَمَ", l: "'ama" }, { a: "غَفَ", l: "ghafa" },
        { a: "قَتَ", l: "qata" }, { a: "كَتَ", l: "kata" }, { a: "نَصَ", l: "nasha" }, { a: "وَلَ", l: "wala" },
        { a: "يَدَ", l: "yada" }, { a: "بَلَ", l: "bala" }, { a: "تَرَ", l: "tara" }, { a: "حَسَ", l: "hasa" },
        { a: "مَنَ", l: "mana" }, { a: "طَقَ", l: "thaqa" }, { a: "زَعَ", l: "za'a" }, { a: "فَقَ", l: "faqa" },
        { a: "شَقَ", l: "syaqa" }, { a: "هَلَ", l: "hala" }, { a: "ثَمَ", l: "tsama" }, { a: "خَشَ", l: "khasya" },
        { a: "دَمَ", l: "dama" }, { a: "ذَرَ", l: "dzara" }, { a: "شَرَ", l: "syara" }, { a: "سَطَ", l: "satha" },
        { a: "ظَلَ", l: "zhala" }, { a: "كَفَ", l: "kafa" }, { a: "مَعَ", l: "ma'a" }, { a: "نَبَ", l: "naba" },
        { a: "وَمَ", l: "wama" }, { a: "عَنَ", l: "'ana" }, { a: "لَمَ", l: "lama" }, { a: "بَكَ", l: "baka" },
        { a: "فَرَ", l: "fara" }, { a: "قَسَ", l: "qasa" }, { a: "طَمَ", l: "thama" }, { a: "نَظَ", l: "nazha" }
    ],
    "iqra2-kasrah": [
        { a: "بِتِ", l: "biti" }, { a: "سِبِ", l: "sibi" }, { a: "جِحِ", l: "jihi" }, { a: "خِلِ", l: "khili" },
        { a: "صِدِ", l: "shidi" }, { a: "ضِرِ", l: "dhiri" }, { a: "عِمِ", l: "'imi" }, { a: "غِفِ", l: "ghifi" },
        { a: "قِتِ", l: "qiti" }, { a: "كِتِ", l: "kiti" }, { a: "نِصِ", l: "nishi" }, { a: "وِلِ", l: "wili" },
        { a: "يِدِ", l: "yidi" }, { a: "بِلِ", l: "bili" }, { a: "تِرِ", l: "tiri" }, { a: "حِسِ", l: "hisi" },
        { a: "مِنِ", l: "mini" }, { a: "طِقِ", l: "thiqi" }, { a: "زِعِ", l: "zi'i" }, { a: "فِقِ", l: "fiqi" },
        { a: "شِقِ", l: "syiqi" }, { a: "هِشِ", l: "hishi" }, { a: "ثِمِ", l: "tsimi" }, { a: "خِشِ", l: "khishi" },
        { a: "دِمِ", l: "dimi" }, { a: "ذِرِ", l: "dziri" }, { a: "شِرِ", l: "syiri" }, { a: "سِطِ", l: "sithi" },
        { a: "ظِلِ", l: "zhili" }, { a: "كِفِ", l: "kifi" }, { a: "مِعِ", l: "mi'i" }, { a: "نِبِ", l: "nibi" },
        { a: "وِمِ", l: "wimi" }, { a: "عِنِ", l: "'ini" }, { a: "لِمِ", l: "limi" }, { a: "بِكِ", l: "biki" },
        { a: "فِرِ", l: "firi" }, { a: "قِسِ", l: "qisi" }, { a: "طِمِ", l: "thimi" }, { a: "نِظِ", l: "nizhi" }
    ],
    "iqra2-dhammah": [
        { a: "بُتُ", l: "butu" }, { a: "سُبُ", l: "subu" }, { a: "جُحُ", l: "juhu" }, { a: "خُلُ", l: "khulu" },
        { a: "صُدُ", l: "shudu" }, { a: "ضُرُ", l: "dhuru" }, { a: "عُمُ", l: "'umu" }, { a: "غُفُ", l: "ghufu" },
        { a: "قُتُ", l: "qutu" }, { a: "كُتُ", l: "kutu" }, { a: "نُصُ", l: "nushu" }, { a: "وُلُ", l: "wulu" },
        { a: "يُدُ", l: "yudu" }, { a: "بُلُ", l: "bulu" }, { a: "تُرُ", l: "turu" }, { a: "حُسُ", l: "husu" },
        { a: "مُنُ", l: "munu" }, { a: "طُقُ", l: "thuqu" }, { a: "زُعُ", l: "zu'u" }, { a: "فُقُ", l: "fuqu" },
        { a: "شُقُ", l: "syuqu" }, { a: "هُشُ", l: "hushu" }, { a: "ثُمُ", l: "tsumu" }, { a: "خُشُ", l: "khushu" },
        { a: "دُمُ", l: "dumu" }, { a: "ذُرُ", l: "dzuru" }, { a: "شُرُ", l: "syuru" }, { a: "سُطُ", l: "suthu" },
        { a: "ظُلُ", l: "zhulu" }, { a: "كُفُ", l: "kufu" }, { a: "مُعُ", l: "mu'u" }, { a: "نُبُ", l: "nubu" },
        { a: "وُمُ", l: "wumu" }, { a: "عُنُ", l: "'unu" }, { a: "لُمُ", l: "lumu" }, { a: "بُكُ", l: "buku" },
        { a: "فُرُ", l: "furu" }, { a: "قُسُ", l: "qusu" }, { a: "طُمُ", l: "thumu" }, { a: "نُظُ", l: "nuzhu" }
    ],

    // ==== IQRA 3 ====
    "iqra3-fathah": [
        { a: "اَبَدَ", l: "abada" }, { a: "اَحَدَ", l: "ahada" }, { a: "اَخَذَ", l: "akhadza" }, { a: "جَعَلَ", l: "ja'ala" },
        { a: "خَلَقَ", l: "khalaqa" }, { a: "ذَهَبَ", l: "dzahaba" }, { a: "رَزَقَ", l: "razaqa" }, { a: "سَجَدَ", l: "sajada" },
        { a: "صَدَقَ", l: "shadaqa" }, { a: "ضَرَبَ", l: "dharaba" }, { a: "ظَلَمَ", l: "zhalama" }, { a: "عَبَدَ", l: "'abada" },
        { a: "غَفَرَ", l: "ghafara" }, { a: "فَعَلَ", l: "fa'ala" }, { a: "قَتَلَ", l: "qatala" }, { a: "كَسَبَ", l: "kasaba" },
        { a: "دَخَلَ", l: "dakhala" }, { a: "خَرَجَ", l: "kharaja" }, { a: "نَظَرَ", l: "nazhara" }, { a: "كَتَبَ", l: "kataba" },
        { a: "قَرَأَ", l: "qara'a" }, { a: "جَلَسَ", l: "jalasa" }, { a: "طَلَبَ", l: "thalaba" }, { a: "بَلَغَ", l: "balagha" },
        { a: "تَرَكَ", l: "taraka" }, { a: "حَكَمَ", l: "hakama" }, { a: "رَفَعَ", l: "rafa'a" }, { a: "سَأَلَ", l: "sa'ala" },
        { a: "شَكَرَ", l: "syakara" }, { a: "صَبَرَ", l: "shabara" }, { a: "فَرَضَ", l: "faradha" }, { a: "عَرَفَ", l: "'arafa" },
        { a: "وَجَدَ", l: "wajada" }, { a: "غَسَلَ", l: "ghasala" }, { a: "كَشَفَ", l: "kasyafa" }, { a: "نَزَلَ", l: "nazala" }
    ],
    "iqra3-kasrah": [
        { a: "عَلِمَ", l: "'alima" }, { a: "سَمِعَ", l: "sami'a" }, { a: "رَحِمَ", l: "rahima" }, { a: "شَهِدَ", l: "syahida" },
        { a: "عَمِلَ", l: "'amila" }, { a: "خَشِيَ", l: "khasyiya" }, { a: "رَضِيَ", l: "radhiya" }, { a: "لَقِيَ", l: "laqiya" },
        { a: "نَسِيَ", l: "nasiya" }, { a: "فَرِحَ", l: "fariha" }, { a: "مَرِضَ", l: "maridha" }, { a: "غَضِبَ", l: "ghadhiba" },
        { a: "سَلِمَ", l: "salima" }, { a: "شَرِبَ", l: "syariba" }, { a: "رَكِبَ", l: "rakiba" }, { a: "حَسِبَ", l: "hasiba" },
        { a: "لَعِبَ", l: "la'iba" }, { a: "حَزِنَ", l: "hazina" }, { a: "تَعِبَ", l: "ta'iba" }, { a: "عَطِشَ", l: "'athisya" },
        { a: "فَهِمَ", l: "fahima" }, { a: "أَمِنَ", l: "amina" }, { a: "بَخِلَ", l: "bakhila" }, { a: "جَهِلَ", l: "jahila" },
        { a: "خَطِفَ", l: "khatifa" }, { a: "عَقِلَ", l: "'aqila" }, { a: "نَدِمَ", l: "nadima" }, { a: "وَسِعَ", l: "wasi'a" },
        { a: "يَئِسَ", l: "ya'isa" }, { a: "عَثِرَ", l: "'atsira" }, { a: "لَبِسَ", l: "labisa" }, { a: "رَبِحَ", l: "rabiha" },
        { a: "شَبِعَ", l: "syabi'a" }, { a: "عَهِدَ", l: "'ahida" }, { a: "بَرِئَ", l: "bari'a" }, { a: "حَذِرَ", l: "hadzira" }
    ],
    "iqra3-dhammah": [
        { a: "كُتِبَ", l: "kutiba" }, { a: "قُرِئَ", l: "quri'a" }, { a: "ضُرِبَ", l: "dhuriba" }, { a: "فُعِلَ", l: "fu'ila" },
        { a: "عُلِمَ", l: "'ulima" }, { a: "رُزِقَ", l: "ruziqa" }, { a: "خُلِقَ", l: "khuliqa" }, { a: "سُئِلَ", l: "su'ila" },
        { a: "شُرِبَ", l: "syuriba" }, { a: "طُلِبَ", l: "thuliba" }, { a: "نُصِرَ", l: "nushira" }, { a: "وُجِدَ", l: "wujida" },
        { a: "غُفِرَ", l: "ghufira" }, { a: "لُعِنَ", l: "lu'ina" }, { a: "مُنِعَ", l: "muni'a" }, { a: "حُشِرَ", l: "hushira" },
        { a: "جُعِلَ", l: "ju'ila" }, { a: "حُمِدَ", l: "humida" }, { a: "قُبِلَ", l: "qubila" }, { a: "وُلِدَ", l: "wulida" },
        { a: "طُرِدَ", l: "thurida" }, { a: "نُفِخَ", l: "nufikha" }, { a: "حُفِظَ", l: "hufizha" }, { a: "بُعِثَ", l: "bu'itsa" },
        { a: "سُرِقَ", l: "suriqa" }, { a: "عُصِرَ", l: "'ushira" }, { a: "غُلِبَ", l: "ghuliba" }, { a: "كُسِرَ", l: "kusira" },
        { a: "هُزِمَ", l: "huzima" }, { a: "وُعِدَ", l: "wu'ida" }, { a: "طُبِعَ", l: "thubi'a" }, { a: "صُرِفَ", l: "shurifa" },
        { a: "نُسِخَ", l: "nusikha" }, { a: "قُطِعَ", l: "quthi'a" }, { a: "ظُلِمَ", l: "zhulima" }, { a: "سُئِمَ", l: "su'ima" }
    ]
};

let currentMainLevel = 'iqra1';
let currentSubLevel = 'dasar'; 
let currentDatasetKey = 'iqra1-dasar'; 

let quizQuestions = [];
let currentQIndex = 0;
let score = 0;
const MAX_QUESTIONS = 20;

const gridContainer = document.getElementById('character-grid');
const learningSection = document.getElementById('learning-section');
const quizSection = document.getElementById('quiz-section');
const resultSection = document.getElementById('result-section');
const levelTitle = document.getElementById('current-level-title');
const exitQuizBtn = document.getElementById('exit-quiz-btn');
const btnDasar = document.getElementById('btn-dasar'); 

// --- FITUR MODE MALAM & HAFALAN ---
const darkModeBtn = document.getElementById('dark-mode-btn');
const hafalanBtn = document.getElementById('hafalan-mode-btn');

// Cek LocalStorage untuk Dark Mode saat web dibuka
if (localStorage.getItem('iqraDarkMode') === 'true') {
    document.body.classList.add('dark-mode');
    darkModeBtn.innerHTML = '☀️ Mode Siang';
}

darkModeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    darkModeBtn.innerHTML = isDark ? '☀️ Mode Siang' : '🌙 Mode Malam';
    localStorage.setItem('iqraDarkMode', isDark); // Simpan pilihan
});

hafalanBtn.addEventListener('click', () => {
    gridContainer.classList.toggle('hafalan-mode');
    const isHafalan = gridContainer.classList.contains('hafalan-mode');
    hafalanBtn.innerHTML = isHafalan ? '👁️ Tampilkan Latin' : '🫣 Mode Hafalan';
});

// --- BAGIAN PEMBELAJARAN ---

function updateDatasetKey() {
    currentDatasetKey = `${currentMainLevel}-${currentSubLevel}`;
}

function renderLearningGrid() {
    gridContainer.innerHTML = '';
    const data = db[currentDatasetKey];
    
    let title = currentMainLevel.replace('iqra', 'Iqra ');
    if (currentSubLevel === 'dasar') {
        title += ' - Huruf Asli';
    } else {
        title += ` - ${currentSubLevel.charAt(0).toUpperCase() + currentSubLevel.slice(1)}`;
    }
    levelTitle.textContent = title;

    data.forEach(char => {
        const card = document.createElement('div');
        card.className = 'char-card';
        card.innerHTML = `
            <div class="arabic">${char.a}</div>
            <div class="latin">${char.l}</div>
        `;
        
        card.addEventListener('click', () => {
            card.style.transform = 'scale(0.95)';
            setTimeout(() => card.style.transform = 'translateY(-5px)', 150);
        });

        gridContainer.appendChild(card);
    });
}

document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentMainLevel = e.target.dataset.level;
        
        if (currentMainLevel === 'iqra1') {
            btnDasar.style.display = 'inline-block';
        } else {
            btnDasar.style.display = 'none';
            if (currentSubLevel === 'dasar') {
                currentSubLevel = 'fathah';
                document.querySelectorAll('.sub-btn').forEach(b => b.classList.remove('active'));
                document.querySelector('[data-sub="fathah"]').classList.add('active');
            }
        }
        
        updateDatasetKey();
        renderLearningGrid();
    });
});

document.querySelectorAll('.sub-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.sub-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentSubLevel = e.target.dataset.sub;
        updateDatasetKey();
        renderLearningGrid();
    });
});

// --- BAGIAN KUIS & HIGH SCORE ---

document.getElementById('start-quiz-btn').addEventListener('click', startQuiz);

document.getElementById('back-to-learning').addEventListener('click', () => {
    resultSection.classList.add('hidden');
    learningSection.classList.remove('hidden');
});

exitQuizBtn.addEventListener('click', () => {
    quizSection.classList.add('hidden');
    learningSection.classList.remove('hidden');
});

function startQuiz() {
    const data = db[currentDatasetKey];
    let shuffledData = [...data].sort(() => 0.5 - Math.random());
    quizQuestions = shuffledData.slice(0, Math.min(MAX_QUESTIONS, data.length));
    
    currentQIndex = 0;
    score = 0;
    
    learningSection.classList.add('hidden');
    resultSection.classList.add('hidden');
    quizSection.classList.remove('hidden');
    
    loadQuestion();
}

function loadQuestion() {
    const q = quizQuestions[currentQIndex];
    document.getElementById('question-counter').textContent = `Soal: ${currentQIndex + 1}/${quizQuestions.length}`;
    document.getElementById('score-display').textContent = `Poin: ${Math.round(score)}`;
    
    const questionElement = document.getElementById('quiz-question');
    questionElement.textContent = q.a;
    
    const optionsGrid = document.getElementById('quiz-options');
    optionsGrid.innerHTML = '';

    const dataset = db[currentDatasetKey];
    let options = [q]; 
    
    while(options.length < 4) {
        let randomItem = dataset[Math.floor(Math.random() * dataset.length)];
        if(!options.find(opt => opt.l === randomItem.l)) {
            options.push(randomItem);
        }
    }

    options.sort(() => 0.5 - Math.random());

    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt.l;
        btn.onclick = () => checkAnswer(btn, opt.l === q.l);
        optionsGrid.appendChild(btn);
    });
}

function checkAnswer(buttonClicked, isCorrect) {
    const allButtons = document.querySelectorAll('.option-btn');
    allButtons.forEach(btn => btn.disabled = true);

    if(isCorrect) {
        buttonClicked.classList.add('correct');
        const pointPerQuestion = 100 / quizQuestions.length; 
        score += pointPerQuestion; 
        document.getElementById('score-display').textContent = `Poin: ${Math.round(score)}`;
    } else {
        buttonClicked.classList.add('wrong');
        allButtons.forEach(btn => {
            if(btn.textContent === quizQuestions[currentQIndex].l) {
                btn.classList.add('correct');
            }
        });
    }

    setTimeout(() => {
        currentQIndex++;
        if(currentQIndex < quizQuestions.length) {
            loadQuestion();
        } else {
            showResult();
        }
    }, 1500);
}

function showResult() {
    quizSection.classList.add('hidden');
    resultSection.classList.remove('hidden');
    
    let finalScore = Math.round(score);
    document.getElementById('final-score').textContent = finalScore;
    
    // Logika High Score (Rekor Tersimpan)
    let highScoreKey = `highscore_${currentDatasetKey}`;
    let savedHighScore = localStorage.getItem(highScoreKey) || 0;
    
    let resultTitle = document.getElementById('result-title');
    
    if (finalScore > savedHighScore) {
        localStorage.setItem(highScoreKey, finalScore);
        savedHighScore = finalScore;
        resultTitle.textContent = "Rekor Baru! 🎉🏆";
    } else {
        resultTitle.textContent = "Kuis Selesai! 🎉";
    }
    
    document.getElementById('high-score-display').textContent = `Rekor Tertinggi: ${savedHighScore}`;
}

// Inisialisasi awal
renderLearningGrid();
