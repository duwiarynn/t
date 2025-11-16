
// ==================== DATA GAME ====================

// Data untuk Level 1 (Kalimat Rumpang - Drag & Drop dengan Pengecoh) - "28 Oktober"
const level1Data = [
    {
        latinQuestion: "Sumpah pemuda dipunmangeti 28 Oktober.",
        jawaQuestion: "ꦱꦸꦩ꧀ꦥꦃꦥꦼꦩꦸꦢꦢꦶꦥꦸꦤ꧀ꦩꦔꦺꦠꦶ____꧉",
        correctAnswer: "꧇꧒꧘꧇ꦲꦺꦴꦏ꧀ꦠꦺꦴꦧꦼꦂ",
        blankPosition: "28 Oktober",
        pieces: [
            "꧇꧒꧘꧇ꦲꦺꦴꦏ꧀ꦠꦺꦴꦧꦼꦂ",  // jawaban benar
            "꧇꧒꧙꧇ꦲꦺꦴꦏ꧀ꦠꦺꦴꦧꦼꦂ",  // pengecoh 1 - angka salah
            "꧇꧓꧘꧇ꦲꦺꦴꦏ꧀ꦠꦺꦴꦧꦼꦂ",  // pengecoh 2 - angka salah
            "꧇꧒꧘꧇ꦲꦺꦴꦒꦺꦴꦱ꧀ꦠꦺꦴꦧꦼꦂ"   // pengecoh 3 - penulisan salah
        ],
        explanation: "Jawaban benar: ꧇꧒꧘꧇ꦲꦺꦴꦏ꧀ꦠꦺꦴꦧꦼꦂ karena angka 28 dan tulisan Oktober ditulis dengan tepat",
        fullSentence: "ꦱꦸꦩ꧀ꦥꦃꦥꦼꦩꦸꦢꦢꦶꦥꦸꦤ꧀ꦩꦔꦺꦠꦶ꧇꧒꧘꧇ꦲꦺꦴꦏ꧀ꦠꦺꦴꦧꦼꦂ꧉"
    },
    {
        latinQuestion: "Tanggal 21 Mei 2004 kula lair ing donya.",
        jawaQuestion: "ꦠꦁꦒꦭ꧀____ꦏꦸꦭꦭꦲꦶꦂꦲꦶꦁꦢꦺꦴꦚꦗ꧉",
        correctAnswer: "꧇꧒꧑꧇ꦩꦺꦆ꧇꧒꧐꧐꧔꧇",
        blankPosition: "21 Mei 2004",
        pieces: [
            "꧇꧒꧑꧇ꦩꦺꦆ꧇꧒꧐꧐꧔꧇",  // jawaban benar
            "꧇꧒꧑꧇ꦩꦺꦆ꧇꧒꧐꧐꧕꧇",  // pengecoh 1 - tahun salah
            "꧇꧒꧒꧇ꦩꦺꦆ꧇꧒꧐꧐꧔꧇",  // pengecoh 2 - tanggal salah
            "꧇꧒꧑꧇ꦩꦺꦪꦤ꧀꧇꧒꧐꧐꧔꧇"   // pengecoh 3 - penulisan salah
        ],
        explanation: "Jawaban benar: ꧇꧒꧑꧇ꦩꦺꦆ꧇꧒꧐꧐꧔꧇ karena angka 21, 2004 dan tulisan Mei ditulis dengan tepat",
        fullSentence: "ꦠꦁꦒꦭ꧀꧇꧒꧑꧇ꦩꦺꦆ꧇꧒꧐꧐꧔꧇ꦏꦸꦭꦭꦲꦶꦂꦲꦶꦁꦢꦺꦴꦚꦗ꧉"
    },
    {
        latinQuestion: "Umurku 15 taun.",
        jawaQuestion: "ꦲꦸꦩꦸꦂꦏꦸ____꧉",
        correctAnswer: "꧇꧑꧕꧇ꦠꦲꦸꦤ꧀",
        blankPosition: "15 taun",
        pieces: [
            "꧇꧑꧕꧇ꦠꦲꦸꦤ꧀",  // jawaban benar
            "꧇꧑꧔꧇ꦠꦲꦸꦤ꧀",  // pengecoh 1 - angka salah
            "꧇꧕꧑꧇ꦠꦲꦸꦤ꧀",  // pengecoh 2 - angka terbalik
            "꧇꧑꧕꧇ꦠꦲꦼꦤ꧀"   // pengecoh 3 - penulisan salah
        ],
        explanation: "Jawaban benar: ꧇꧑꧕꧇ꦠꦲꦸꦤ꧀ karena angka 15 dan tulisan taun ditulis dengan tepat",
        fullSentence: "ꦲꦸꦩꦸꦂꦏꦸ꧇꧑꧕꧇ꦠꦲꦸꦤ꧀꧉"
    },
    {
        latinQuestion: "Aku kelas 8.",
        jawaQuestion: "ꦲꦏꦸꦏꦼꦭꦼꦱ꧀____꧉",
        correctAnswer: "꧇꧘꧇",
        blankPosition: "8",
        pieces: [
            "꧇꧘꧇",  // jawaban benar
            "꧇꧙꧇",  // pengecoh 1 - angka salah
            "꧇꧗꧇",  // pengecoh 2 - angka salah
            "꧘"      // pengecoh 3 - tanpa pada pangkat
        ],
        explanation: "Jawaban benar: ꧇꧘꧇ karena angka 8 ditulis dengan tepat dan diapit pada pangkat",
        fullSentence: "ꦲꦏꦸꦏꦼꦭꦼꦱ꧀꧇꧘꧇꧉"
    },
    {
        latinQuestion: "Jarak omahe udin karo kampus 15 kilometer.",
        jawaQuestion: "ꦗꦫꦏ꧀ꦲꦺꦴꦩꦲꦺꦈꦢꦶꦤ꧀ꦏꦫꦺꦴꦏꦩ꧀ꦥꦸꦱ____꧉",
        correctAnswer: "꧇꧑꧕꧇ꦏꦶꦭꦺꦴꦩꦺꦠꦼꦂ",
        blankPosition: "15 kilometer",
        pieces: [
            "꧇꧑꧕꧇ꦏꦶꦭꦺꦴꦩꦺꦠꦼꦂ",  // jawaban benar
            "꧇꧑꧔꧇ꦏꦶꦭꦺꦴꦩꦺꦠꦼꦂ",  // pengecoh 1 - angka salah
            "꧇꧕꧑꧇ꦏꦶꦭꦺꦴꦩꦺꦠꦼꦂ",  // pengecoh 2 - angka terbalik
            "꧇꧑꧕꧇ꦏꦶꦭꦺꦴꦩꦺꦠꦼꦼꦂ"   // pengecoh 3 - penulisan salah
        ],
        explanation: "Jawaban benar: ꧇꧑꧕꧇ꦏꦶꦭꦺꦴꦩꦺꦠꦼꦂ karena angka 15 dan tulisan kilometer ditulis dengan tepat",
        fullSentence: "ꦗꦫꦏ꧀ꦲꦺꦴꦩꦲꦺꦈꦢꦶꦤ꧀ꦏꦫꦺꦴꦏꦩ꧀ꦥꦸꦱ꧇꧑꧕꧇ꦏꦶꦭꦺꦴꦩꦺꦠꦼꦂ꧉"
    },
    {
        latinQuestion: "28 Oktober",
        jawaQuestion: "____",
        correctAnswer: "꧇꧒꧘꧇ꦆꦏ꧀ꦠꦺꦴꦧꦼꦂ",
        blankPosition: "28 Oktober",
        pieces: [
            "꧇꧒꧘꧇ꦆꦏ꧀ꦠꦺꦴꦧꦼꦂ",  // jawaban benar
            "꧇꧒꧙꧇ꦆꦏ꧀ꦠꦺꦴꦧꦼꦂ",  // pengecoh 1 - angka salah
            "꧇꧓꧘꧇ꦆꦏ꧀ꦠꦺꦴꦧꦼꦂ",  // pengecoh 2 - angka salah
            "꧇꧒꧘꧇ꦲꦺꦴꦏ꧀ꦠꦺꦴꦧꦼꦂ"   // pengecoh 3 - penulisan berbeda
        ],
        explanation: "Jawaban benar: ꧇꧒꧘꧇ꦆꦏ꧀ꦠꦺꦴꦧꦼꦂ karena angka 28 dan tulisan Oktober ditulis dengan tepat",
        fullSentence: "꧇꧒꧘꧇ꦆꦏ꧀ꦠꦺꦴꦧꦼꦂ"
    },
    {
        latinQuestion: "1945 Indonesia Merdeka",
        jawaQuestion: "____",
        correctAnswer: "꧇꧑꧙꧔꧕꧇ꦆꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲꦺꦩꦼꦂꦢꦺꦏ",
        blankPosition: "1945 Indonesia Merdeka",
        pieces: [
            "꧇꧑꧙꧔꧕꧇ꦆꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲꦺꦩꦼꦂꦢꦺꦏ",  // jawaban benar
            "꧇꧑꧙꧕꧔꧇ꦆꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲꦺꦩꦼꦂꦢꦺꦏ",  // pengecoh 1 - angka terbalik
            "꧇꧑꧘꧔꧕꧇ꦆꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲꦺꦩꦼꦂꦢꦺꦏ",  // pengecoh 2 - angka salah
            "꧇꧑꧙꧔꧕꧇ꦲꦶꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲꦩꦼꦂꦢꦺꦏ"   // pengecoh 3 - penulisan berbeda
        ],
        explanation: "Jawaban benar: ꧇꧑꧙꧔꧕꧇ꦆꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲꦺꦩꦼꦂꦢꦺꦏ karena angka 1945 dan tulisan Indonesia Merdeka ditulis dengan tepat",
        fullSentence: "꧇꧑꧙꧔꧕꧇ꦆꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲꦺꦩꦼꦂꦢꦺꦏ"
    },
    {
        latinQuestion: "Aku kelas 8",
        jawaQuestion: "ꦲꦏꦸꦏꦼꦭꦼꦱ꧀____",
        correctAnswer: "꧇꧘꧇",
        blankPosition: "8",
        pieces: [
            "꧇꧘꧇",  // jawaban benar
            "꧇꧙꧇",  // pengecoh 1 - angka salah
            "꧇꧗꧇",  // pengecoh 2 - angka salah
            "꧘"      // pengecoh 3 - tanpa pada pangkat
        ],
        explanation: "Jawaban benar: ꧇꧘꧇ karena angka 8 ditulis dengan tepat dan diapit pada pangkat",
        fullSentence: "ꦲꦏꦸꦏꦼꦭꦼꦱ꧀꧇꧘꧇"
    },
    {
        latinQuestion: "2019 Pandemi teka ing Indonesia",
        jawaQuestion: "____",
        correctAnswer: "꧇꧒꧐꧑꧙꧇ꦥꦤ꧀ꦢꦺꦩꦶꦠꦺꦏꦲꦶꦁꦆꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲꦺ",
        blankPosition: "2019 Pandemi teka ing Indonesia",
        pieces: [
            "꧇꧒꧐꧑꧙꧇ꦥꦤ꧀ꦢꦺꦩꦶꦠꦺꦏꦲꦶꦁꦆꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲꦺ",  // jawaban benar
            "꧇꧒꧐꧑꧘꧇ꦥꦤ꧀ꦢꦺꦩꦶꦠꦺꦏꦲꦶꦁꦆꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲꦺ",  // pengecoh 1 - angka salah
            "꧇꧒꧐꧑꧙꧇ꦥꦤ꧀ꦢꦼꦩꦶꦠꦺꦏꦲꦶꦁꦆꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲꦺ",  // pengecoh 2 - penulisan salah
            "꧇꧒꧐꧑꧙꧇ꦥꦤ꧀ꦢꦺꦩꦶꦠꦺꦏꦲꦶꦁꦲꦶꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲ"   // pengecoh 3 - penulisan berbeda
        ],
        explanation: "Jawaban benar: ꧇꧒꧐꧑꧙꧇ꦥꦤ꧀ꦢꦺꦩꦶꦠꦺꦏꦲꦶꦁꦆꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲꦺ karena angka 2019 dan tulisan Pandemi teka ing Indonesia ditulis dengan tepat",
        fullSentence: "꧇꧒꧐꧑꧙꧇ꦥꦤ꧀ꦢꦺꦩꦶꦠꦺꦏꦲꦶꦁꦆꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲꦺ"
    },
    {
        latinQuestion: "02045",
        jawaQuestion: "____",
        correctAnswer: "꧇꧐꧒꧐꧔꧕꧇",
        blankPosition: "02045",
        pieces: [
            "꧇꧐꧒꧐꧔꧕꧇",  // jawaban benar
            "꧇꧐꧒꧐꧓꧕꧇",  // pengecoh 1 - angka salah
            "꧇꧐꧒꧐꧔꧖꧇",  // pengecoh 2 - angka salah
            "꧇꧐꧒꧐꧔꧕"      // pengecoh 3 - tanpa pada pangkat penutup
        ],
        explanation: "Jawaban benar: ꧇꧐꧒꧐꧔꧕꧇ karena angka 02045 ditulis dengan tepat dan diapit pada pangkat",
        fullSentence: "꧇꧐꧒꧐꧔꧕꧇"
    },

];

// Data untuk Level 2 (Drag & Drop) - "Aku tuku 2 buku"
const level2Data = [
    {
        question: "Aku tuku 2 buku",
        answer: "ꦲꦏꦸꦠꦸꦏꦸ꧇꧒꧇ꦧꦸꦏꦸ",
        pieces: ["ꦲ","ꦏꦸ", "ꦠꦸ","ꦏꦸ", "꧇꧒꧇", "ꦧꦸ","ꦏꦸ","꧓"]
    },
    {
        question: "Budi diparingi arta simbah 4000 rupiyah",
        answer: "ꦧꦸꦢꦶꦢꦶꦥꦫꦶꦔꦶꦲꦂꦠꦱꦶꦩ꧀ꦧꦃ꧇꧔꧐꧐꧐꧇ꦫꦸꦥꦶꦪꦃ",
        pieces: ["ꦧꦸ","ꦢꦶ", "ꦢꦶ","ꦥ","ꦫꦶ","ꦔꦶ", "ꦲꦂ","ꦠ", "ꦱꦶ","ꦩ꧀ꦧꦃ", "꧇꧔꧐꧐꧐꧇", "ꦫꦸ","ꦥꦶ","ꦪꦃ","꧇꧔꧈꧐꧐꧐꧇"]
    },
    {
        question: "Ibu tumbas tahu 10 lan tempe 3",
        answer: "ꦲꦶꦧꦸꦠꦸꦩ꧀ꦧꦱ꧀ꦠꦲꦸ꧇꧑꧐꧇ꦭꦤ꧀ꦠꦺꦩ꧀ꦥꦺ꧇꧓꧉",
        pieces: ["ꦲꦶ","ꦧꦸ", "ꦠꦸ","ꦩ꧀ꦧ","ꦱ꧀ꦠ", "ꦲꦸ", "꧇꧑꧐꧇", "ꦭ","ꦤ꧀", "ꦠꦺ","ꦩ꧀ꦥꦺ", "꧇꧓꧇","꧇꧓꧉"]
    },
    {
        question: "Bapak wangsul tabuh 5 sore",
        answer: "ꦧꦥꦏ꧀ꦮꦁꦱꦸꦭ꧀ꦠꦧꦸꦃ꧇꧕꧇ꦱꦺꦴꦫꦺ",
        pieces: ["ꦧ","ꦥ","ꦏ꧀ꦮꦁ", "ꦱꦸ","ꦭ꧀ꦠ", "ꦧꦸꦃ", "꧇꧕꧇", "ꦱꦺꦴ","ꦫꦺ"]
    },
    {
        question: "Candra tuku sate cacahe 10 regane 9000 rupiyah",
        answer: "ꦕꦤ꧀ꦢꦿꦠꦸꦏꦸꦱꦠꦺꦕꦕꦃꦤꦺ꧇꧑꧐꧇ꦫꦺꦒꦤꦺ꧇꧙꧐꧐꧐꧇ꦫꦸꦥꦶꦪꦃ",
        pieces: ["ꦕ","ꦤ꧀ꦢꦿ", "ꦠꦸ","ꦏꦸ", "ꦱ","ꦠꦺ", "ꦕ","ꦕꦃ","ꦤꦺ", "꧇꧑꧐꧇", "ꦫꦺ","ꦒ","ꦤꦺ", "꧇꧙꧐꧐꧐꧇", "ꦫꦸ","ꦥꦶ","ꦪꦃ"]
    },
    {
        question: "Indonesia merdeka taun 1945",
        answer: "ꦲꦶꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲꦩꦼꦂꦢꦺꦏꦠꦲꦸꦤ꧀꧇꧑꧙꧔꧕꧇",
        pieces: ["ꦲꦶ","ꦤ꧀ꦢꦺꦴ","ꦤꦺ","ꦱꦶ","ꦲ", "ꦩꦼꦂ","ꦢꦺ","ꦏ", "ꦠ","ꦲꦸ","ꦤ꧀", "꧇꧑꧙꧔꧕꧇", "꧇꧑꧙꧕꧔꧇"]
    },
    {
        question: "Jihad gadhah iwak abang 2, kuning 3, putih 5 ing akuarium",
        answer: "ꦗꦶꦲꦢꦒꦝꦃꦲꦶꦮꦏ꧀ꦲꦧꦁ꧇꧒꧇ꦏꦸꦤꦶꦁ꧇꧓꧇ꦥꦸꦠꦶꦃ꧇꧕꧇ꦲꦁꦏꦸꦲꦫꦶꦲꦸꦩ꧉",
        pieces: ["ꦗꦶ","ꦲ","ꦢ", "ꦒ","ꦝ","ꦃ", "ꦲꦶ","ꦮ","ꦏ꧀", "ꦲ","ꦧ","ꦁ", "꧇꧒꧇", "ꦏꦸ","ꦤꦶ","ꦁ", "꧇꧓꧇", "ꦥꦸ","ꦠꦶ","ꦃ", "꧇꧕꧇", "ꦲꦁ","ꦏꦸ","ꦲ","ꦫꦶ","ꦲꦸ","ꦩ", "꧇꧔꧇"]
    },
    {
        question: "Daleme dinda ana ing Jalan Banjararum 5 Yogyakarta",
        answer: "ꦢꦭꦺꦩꦺꦢꦶꦤ꧀ꦢꦲꦤꦲꦶꦁꦗꦭꦤ꧀ꦧꦚ꧀ꦗꦫꦫꦸꦩ꧇꧕꧇ꦔꦾꦺꦴꦒꦾꦏꦂꦠ꧉",
        pieces: ["ꦢ","ꦭꦺ","ꦩꦺ", "ꦢꦶ","ꦤ꧀","ꦢ", "ꦲ","ꦤ", "ꦲꦶ","ꦁ", "ꦗ","ꦭ","ꦤ꧀", "ꦧ","ꦚ꧀","ꦗ","ꦫ","ꦫꦸ","ꦩ", "꧇꧕꧇", "ꦔꦾꦺꦴ","ꦒꦾ","ꦏ","ꦂ","ꦠ", "꧇꧔꧇"]
    },
    {
        question: "Simbahku saking bapak gadhah anak 5, wadon 3, lanang 2",
        answer: "ꦱꦶꦩ꧀ꦧꦃꦏꦸꦱꦏꦶꦁꦧꦥꦏ꧀ꦒꦝꦃꦲꦤꦏ꧇꧕꧇ꦮꦢꦺꦴꦤ꧇꧓꧇ꦭꦤꦁ꧇꧒꧇꧉",
        pieces: ["ꦱꦶ","ꦩ꧀","ꦧ","ꦃ","ꦏꦸ", "ꦱ","ꦏꦶ","ꦁ", "ꦧ","ꦥ","ꦏ꧀", "ꦒ","ꦝ","ꦃ", "ꦲ","ꦤ","ꦏ", "꧇꧕꧇", "ꦮ","ꦢꦺꦴ","ꦤ", "꧇꧓꧇", "ꦭ","ꦤ","ꦁ", "꧇꧒꧇", "꧇꧑꧇"]
    },
    {
        question: "Bapak kondur tabuh 16.15 dene ibu wangsul tabuh 15.00",
        answer: "ꦧꦥꦏ꧀ꦏꦺꦴꦤ꧀ꦢꦸꦂꦠꦧꦸꦃ꧇꧑꧖꧈꧑꧕꧇ꦢꦺꦤꦺꦲꦶꦧꦸꦮꦁꦱꦸꦭꦠꦧꦸꦃ꧇꧑꧕꧈꧐꧐꧇꧉",
        pieces: ["ꦧ","ꦥ","ꦏ꧀", "ꦏꦺꦴ","ꦤ꧀","ꦢ","ꦸ","ꦂ", "ꦠ","ꦧ","ꦸ","ꦃ", "꧇꧑꧖꧈꧑꧕꧇", "ꦢꦺ","ꦤꦺ", "ꦲꦶ","ꦧ","ꦸ", "ꦮ","ꦁ","ꦱ","ꦸ","ꦭ", "ꦠ","ꦧ","ꦸ","ꦃ", "꧇꧑꧕꧈꧐꧐꧇", "꧇꧑꧖꧈꧑꧔꧇"]
    }
];

// Data untuk Level 3 (Pilihan Ganda) - "Upacara dinten senin"
const level3Data = [
    {
        question: "Pilih tulisan aksara Jawa yang benar untuk: Upacara dinten senin dipunwiwiti tabuh 07.30",
        options: [
            "ꦲꦸꦥꦕꦫꦢꦶꦤ꧀ꦠꦺꦤ꧀ꦱꦼꦤꦶꦤ꧀ꦢꦶꦥꦸꦤ꧀ꦮꦶꦮꦶꦠꦶꦠꦧꦸꦃ꧇꧐꧗꧈꧓꧐꧇꧉",
            "ꦲꦸꦥꦕꦫꦢꦶꦤ꧀ꦠꦺꦤ꧀ꦱꦼꦤꦶꦤ꧀ꦢꦶꦥꦸꦤ꧀ꦮꦶꦮꦶꦠꦶꦠꦧꦸꦃ꧇꧐꧗꧈꧓꧑꧇꧉",
            "ꦲꦸꦥꦕꦫꦢꦶꦤ꧀ꦠꦺꦤ꧀ꦱꦼꦤꦶꦤ꧀ꦢꦶꦥꦸꦤ꧀ꦮꦶꦮꦶꦠꦶꦠꦧꦸꦃ꧇꧐꧘꧈꧓꧐꧇꧉",
            "ꦲꦸꦥꦕꦫꦢꦶꦤ꧀ꦠꦺꦤ꧀ꦱꦼꦤꦶꦤ꧀ꦢꦶꦥꦸꦤ꧀ꦮꦶꦮꦶꦠꦶꦠꦧꦸꦃ꧇꧐꧗꧈꧔꧐꧇꧉"
        ],
        correct: 0,
        explanation: "Jawaban a benar karena angka 07.30 ditulis dengan tepat: ꧇꧐꧗꧈꧓꧐꧇"
    },
    {
        question: "Pilih tulisan aksara Jawa yang benar untuk: Ucok ngarit suket 1 bagor kanggo makani 2 sapi",
        options: [
            "ꦈꦕꦺꦴꦏ꧀ꦔꦫꦶꦠ꧀ꦱꦸꦏꦼꦠ꧇꧑꧇ꦧꦒꦺꦴꦂꦏꦁꦒꦺꦴꦩꦏꦤꦶ꧇꧒꧇ꦱꦥꦶ꧉",
            "ꦈꦕꦺꦴꦏ꧀ꦔꦫꦶꦠ꧀ꦱꦸꦏꦼꦠ꧇꧙꧇ꦧꦒꦺꦴꦂꦏꦁꦒꦺꦴꦩꦏꦤꦶ꧇꧒꧇ꦱꦥꦶ꧉",
            "ꦈꦕꦺꦴꦏ꧀ꦔꦫꦶꦠ꧀ꦱꦸꦏꦼꦠ꧇꧑꧇ꦧꦒꦺꦴꦂꦏꦁꦒꦺꦴꦩꦏꦤꦶ꧇꧓꧇ꦱꦥꦶ꧉",
            "ꦈꦕꦺꦴꦏ꧀ꦔꦫꦶꦠ꧀ꦱꦸꦏꦼꦠ꧇꧑꧇ꦧꦒꦺꦴꦼꦂꦏꦁꦒꦺꦴꦩꦏꦤꦶ꧇꧒꧇ꦱꦥꦶ꧉"
        ],
        correct: 0,
        explanation: "Jawaban a benar karena angka 1, 2 dan tulisan bagor, sapi ditulis dengan tepat"
    },
    {
        question: "Pilih tulisan aksara Jawa yang benar untuk: 2019 Pandemi teka ing Indonesia",
        options: [
            "꧇꧒꧐꧑꧙꧇ꦥꦤ꧀ꦢꦼꦩꦶꦠꦺꦏꦲꦶꦁꦲꦶꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲꦺ",
            "꧇꧒꧐꧑꧘꧇ꦥꦤ꧀ꦢꦼꦩꦶꦠꦺꦏꦲꦶꦁꦲꦶꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲꦺ",
            "꧇꧒꧐꧑꧙꧇ꦥꦤ꧀ꦢꦼꦩꦺꦠꦺꦏꦲꦶꦁꦲꦶꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲꦺ",
            "꧇꧒꧐꧑꧙꧇ꦥꦤ꧀ꦢꦼꦩꦶꦠꦺꦏꦲꦶꦁꦲꦶꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲꦼ"
        ],
        correct: 0,
        explanation: "Jawaban a benar karena angka 2019 dan tulisan Pandemi teka ing Indonesia ditulis dengan tepat"
    },
    {
        question: "Pilih tulisan aksara Jawa yang benar untuk: 02045",
        options: [
            "꧇꧐꧒꧐꧔꧕꧇",
            "꧇꧐꧒꧐꧓꧕꧇",
            "꧇꧐꧒꧐꧔꧖꧇",
            "꧇꧐꧒꧐꧔꧕"
        ],
        correct: 0,
        explanation: "Jawaban a benar karena angka 02045 ditulis dengan tepat dan diapit pada pangkat"
    },
    {
        question: "Pilih tulisan aksara Jawa yang benar untuk: 170 meter",
        options: [
            "꧇꧑꧗꧐꧇ꦩꦺꦠꦼꦂ",
            "꧇꧑꧗꧑꧇ꦩꦺꦠꦼꦂ",
            "꧇꧑꧘꧐꧇ꦩꦺꦠꦼꦂ",
            "꧇꧑꧗꧐꧇ꦩꦺꦠꦼꦼꦂ"
        ],
        correct: 0,
        explanation: "Jawaban a benar karena angka 170 dan tulisan meter ditulis dengan tepat"
    },
    {
        question: "Pilih tulisan aksara Jawa yang benar untuk: Adiku ringking 5 saking 30 siswa",
        options: [
            "ꦲꦢꦶꦏꦸꦫꦶꦁꦏꦶꦁ꧇꧕꧇ꦱꦏꦶꦁ꧇꧓꧐꧇ꦱꦶꦱ꧀ꦮ",
            "ꦲꦢꦶꦏꦸꦫꦶꦁꦏꦶꦁ꧇꧔꧇ꦱꦏꦶꦁ꧇꧓꧐꧇ꦱꦶꦱ꧀ꦮ",
            "ꦲꦢꦶꦏꦸꦫꦶꦁꦏꦶꦁ꧇꧕꧇ꦱꦏꦶꦁ꧇꧓꧑꧇ꦱꦶꦱ꧀ꦮ",
            "ꦲꦢꦶꦏꦸꦫꦶꦁꦏꦶꦁ꧇꧕꧇ꦱꦏꦶꦁ꧇꧓꧐꧇ꦱꦶꦱ꧀ꦮꦺ"
        ],
        correct: 0,
        explanation: "Jawaban a benar karena angka 5 dan 30 ditulis dengan tepat dan diapit pada pangkat"
    },
    {
        question: "Pilih tulisan aksara Jawa yang benar untuk: Sumpah pemuda dipunmangeti 28 Oktober",
        options: [
            "ꦱꦸꦩ꧀ꦥꦃꦥꦼꦩꦸꦢꦢꦶꦥꦸꦤ꧀ꦩꦔꦺꦠꦶ꧇꧒꧘꧇ꦆꦏ꧀ꦠꦺꦴꦧꦼꦂ꧉",
            "ꦱꦸꦩ꧀ꦥꦃꦥꦼꦩꦸꦢꦢꦶꦥꦸꦤ꧀ꦩꦔꦺꦠꦶ꧇꧓꧙꧇ꦆꦏ꧀ꦠꦺꦴꦧꦼꦂ꧉",
            "ꦱꦸꦩ꧀ꦥꦃꦥꦼꦩꦸꦢꦢꦶꦥꦸꦤ꧀ꦩꦔꦺꦠꦶ꧇꧒꧘꧇ꦆꦏ꧀ꦠꦺꦴꦧꦼꦂ꧉",
            "ꦱꦸꦩ꧀ꦥꦃꦥꦼꦩꦸꦢꦢꦶꦥꦸꦤ꧀ꦩꦔꦺꦠꦶ꧇꧒꧙꧇ꦆꦏ꧀ꦠꦺꦴꦧꦼꦂ꧉"
        ],
        correct: 0,
        explanation: "Jawaban a benar karena angka 28 dan tulisan Oktober ditulis dengan tepat"
    },
    {
        question: "Pilih tulisan aksara Jawa yang benar untuk: Tanggal 21 Mei 2004 kula lair ing donya",
        options: [
            "ꦠꦁꦒꦭ꧀꧇꧒꧑꧇ꦩꦺꦆ꧇꧒꧐꧐꧔꧇ꦏꦸꦭꦭꦲꦶꦂꦲꦶꦁꦢꦺꦴꦚꦗ꧉",
            "ꦠꦁꦒꦭ꧀꧇꧒꧑꧇ꦩꦺꦆ꧇꧓꧐꧐꧕꧇ꦏꦸꦭꦭꦲꦶꦂꦲꦶꦁꦢꦺꦴꦚꦗ꧉",
            "ꦠꦁꦒꦭ꧀꧇꧒꧑꧇ꦩꦺꦆ꧇꧒꧐꧐꧕꧇ꦏꦸꦭꦭꦲꦶꦂꦲꦶꦁꦢꦺꦴꦚꦗ꧉",
            "ꦠꦁꦒꦭ꧀꧇꧒꧑꧇ꦩꦺꦆ꧇꧒꧐꧐꧔꧇ꦏꦸꦭꦭꦲꦶꦂꦲꦶꦁꦢꦺꦴꦚꦗ꧉"
        ],
        correct: 0,
        explanation: "Jawaban a benar karena angka 21, 2004 dan tulisan Mei ditulis dengan tepat"
    },
    {
        question: "Pilih tulisan aksara Jawa yang benar untuk: Jarak omahe Udin karo kampus 15 kilometer",
        options: [
            "ꦗꦫꦏ꧀ꦲꦺꦴꦩꦲꦺꦈꦢꦶꦤ꧀ꦏꦫꦺꦴꦏꦩ꧀ꦥꦸꦱ꧇꧑꧕꧇ꦏꦶꦭꦺꦴꦩꦺꦠꦼꦂ꧉",
            "ꦗꦫꦏ꧀ꦲꦺꦴꦩꦲꦺꦈꦢꦶꦤ꧀ꦏꦫꦺꦴꦏꦩ꧀ꦥꦸꦱ꧇꧑꧔꧇ꦏꦶꦭꦺꦴꦩꦺꦠꦼꦂ꧉",
            "ꦗꦫꦏ꧀ꦲꦺꦴꦩꦲꦺꦈꦢꦶꦤ꧀ꦏꦫꦺꦴꦏꦩ꧀ꦥꦸꦱ꧇꧕꧑꧇ꦏꦶꦭꦺꦴꦩꦺꦠꦼꦂ꧉",
            "ꦗꦫꦏ꧀ꦲꦺꦴꦩꦲꦺꦈꦢꦶꦤ꧀ꦏꦫꦺꦴꦏꦩ꧀ꦥꦸꦱ꧇꧑꧕꧇ꦏꦶꦭꦺꦴꦩꦺꦠꦼꦂ꧉"
        ],
        correct: 0,
        explanation: "Jawaban a benar karena angka 15 dan tulisan kilometer ditulis dengan tepat"
    },
    {
        question: "Pilih tulisan aksara Jawa yang benar untuk: Kipasku regane 175.000 rupiyah",
        options: [
            "ꦏꦶꦥꦱ꧀ꦏꦸꦫꦺꦒꦤꦺ꧇꧑꧗꧕꧈꧐꧐꧐꧇ꦫꦸꦥꦶꦪꦃ꧉",
            "ꦏꦶꦥꦱ꧀ꦏꦸꦫꦺꦒꦤꦺ꧇꧑꧗꧔꧈꧐꧐꧐꧇ꦫꦸꦥꦶꦪꦃ꧉",
            "ꦏꦶꦥꦱ꧀ꦏꦸꦫꦺꦒꦤꦺ꧇꧙꧗꧕꧈꧐꧐꧐꧇ꦫꦸꦥꦶꦪꦃ꧉",
            "ꦏꦶꦥꦱ꧀ꦏꦸꦫꦺꦒꦤꦺ꧇꧙꧗꧔꧈꧐꧐꧐꧇ꦫꦸꦥꦶꦪꦃ꧉"
        ],
        correct: 0,
        explanation: "Jawaban a benar karena angka 175.000 ditulis dengan tepat"
    },
    {
        question: "Pilih tulisan aksara Jawa yang benar untuk: Wonten maneka buah: apel 5, jeruk 2, mangga 6, anggur 1, kelengkeng 12 ing kulkas",
        options: [
            "ꦮꦺꦴꦤ꧀ꦠꦺꦤ꧀ꦩꦤꦺꦏꦧꦸꦮꦃꦲꦥꦼꦭ꧀꧇꧕꧇ꦗꦼꦫꦸꦏ꧀꧇꧒꧇ꦩꦁꦒ꧇꧖꧇ꦲꦁꦒꦸꦂ꧇꧑꧇ꦏꦼꦭꦼꦁꦏꦁ꧇꧑꧒꧇ꦲꦶꦁꦏꦸꦭ꧀ꦏꦱ꧉",
            "ꦮꦺꦴꦤ꧀ꦠꦺꦤ꧀ꦩꦤꦺꦏꦧꦸꦮꦃꦲꦥꦼꦭ꧀꧇꧔꧇ꦗꦼꦫꦸꦏ꧀꧇꧒꧇ꦩꦁꦒ꧇꧖꧇ꦲꦁꦒꦸꦂ꧇꧑꧇ꦏꦼꦭꦼꦁꦏꦁ꧇꧑꧒꧇ꦲꦶꦁꦏꦸꦭ꧀ꦏꦱ꧉",
            "ꦮꦺꦴꦤ꧀ꦠꦺꦤ꧀ꦩꦤꦺꦏꦧꦸꦮꦃꦲꦥꦼꦭ꧀꧇꧕꧇ꦗꦼꦫꦸꦏ꧀꧇꧓꧇ꦩꦁꦒ꧇꧖꧇ꦲꦁꦒꦸꦂ꧇꧑꧇ꦏꦼꦭꦼꦁꦏꦁ꧇꧑꧒꧇ꦲꦶꦁꦏꦸꦭ꧀ꦏꦱ꧉",
            "ꦮꦺꦴꦤ꧀ꦠꦺꦤ꧀ꦩꦤꦺꦏꦧꦸꦮꦃꦲꦥꦼꦭ꧀꧇꧕꧇ꦗꦼꦫꦸꦏ꧀꧇꧒꧇ꦩꦁꦒ꧇꧖꧇ꦲꦁꦒꦸꦂ꧇꧑꧇ꦏꦼꦭꦼꦁꦏꦁ꧇꧑꧓꧇ꦲꦶꦁꦏꦸꦭ꧀ꦏꦱ꧉"
        ],
        correct: 0,
        explanation: "Jawaban a benar karena semua angka (5, 2, 6, 1, 12) ditulis dengan tepat"
    },
    {
        question: "Pilih tulisan aksara Jawa yang benar untuk: Biji ujian Jono apik: basa Indonesia 98, basa Inggris 87, matematika 94",
        options: [
            "ꦧꦶꦗꦶꦲꦸꦗꦶꦲꦤ꧀ꦗꦺꦴꦤꦺꦴꦲꦥꦶꦏ꧀ꦧꦱꦲꦶꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲ꧇꧑꧘꧇ꦧꦱꦲꦶꦁꦒꦿꦶꦱ꧇꧘꧗꧇ꦩꦠꦼꦩꦠꦶꦏ꧇꧙꧔꧇꧉",
            "ꦧꦶꦗꦶꦲꦸꦗꦶꦲꦤ꧀ꦗꦺꦴꦤꦺꦴꦲꦥꦶꦏ꧀ꦧꦱꦲꦶꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲ꧇꧙꧘꧇ꦧꦱꦲꦶꦁꦒꦿꦶꦱ꧇꧘꧙꧇ꦩꦠꦼꦩꦠꦶꦏ꧇꧙꧕꧇꧉",
            "ꦧꦶꦗꦶꦲꦸꦗꦶꦲꦤ꧀ꦗꦺꦴꦤꦺꦴꦲꦥꦶꦏ꧀ꦧꦱꦲꦶꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲ꧇꧑꧘꧇ꦧꦱꦲꦶꦁꦒꦿꦶꦱ꧇꧘꧗꧇ꦩꦠꦼꦩꦠꦶꦏ꧇꧙꧕꧇꧉",
            "ꦧꦶꦗꦶꦲꦸꦗꦶꦲꦤ꧀ꦗꦺꦴꦤꦺꦴꦲꦥꦶꦏ꧀ꦧꦱꦲꦶꦤ꧀ꦢꦺꦴꦤꦺꦱꦶꦲ꧇꧙꧘꧇ꦧꦱꦲꦶꦁꦒꦿꦶꦱ꧇꧘꧗꧇ꦩꦠꦼꦩꦠꦶꦏ꧇꧙꧔꧇꧉"
        ],
        correct: 0,
        explanation: "Jawaban a benar karena angka 98, 87, dan 94 ditulis dengan tepat"
    },
    {
        question: "Pilih tulisan aksara Jawa yang benar untuk: Sigit menyang Kalimantan taun 2018 banjur bali taun 2026",
        options: [
            "ꦱꦶꦒꦶꦠ꧀ꦩꦼꦚꦁꦏꦭꦶꦩꦤ꧀ꦠꦤ꧀ꦠꦲꦸꦤ꧀꧇꧒꧐꧑꧘꧇ꦧꦚ꧀ꦗꦸꦂꦧꦭꦶꦠꦲꦸꦤ꧀꧇꧒꧐꧒꧖꧇꧉",
            "ꦱꦶꦒꦶꦠ꧀ꦩꦼꦚꦁꦏꦭꦶꦩꦤ꧀ꦠꦤ꧀ꦠꦲꦸꦤ꧀꧇꧓꧐꧑꧖꧇ꦧꦚ꧀ꦗꦸꦂꦧꦭꦶꦠꦲꦸꦤ꧀꧇꧒꧐꧒꧖꧇꧉",
            "ꦱꦶꦒꦶꦠ꧀ꦩꦼꦚꦁꦏꦭꦶꦩꦤ꧀ꦠꦤ꧀ꦠꦲꦸꦤ꧀꧇꧓꧐꧑꧘꧇ꦧꦚ꧀ꦗꦸꦂꦧꦭꦶꦠꦲꦸꦤ꧀꧇꧒꧐꧒꧖꧇꧉",
            "ꦱꦶꦒꦶꦠ꧀ꦩꦼꦚꦁꦏꦭꦶꦩꦤ꧀ꦠꦤ꧀ꦠꦲꦸꦤ꧀꧇꧒꧐꧑꧖꧇ꦧꦚ꧀ꦗꦸꦂꦧꦭꦶꦠꦲꦸꦤ꧀꧇꧒꧐꧒꧖꧇꧉"
        ],
        correct: 0,
        explanation: "Jawaban a benar karena angka 2018 dan 2026 ditulis dengan tepat"
    },
    {
        question: "Pilih tulisan aksara Jawa yang benar untuk: Jalan Kebonagung 16, Minggir 55562, nomor telepon 17567",
        options: [
            "ꦗꦭꦤ꧀ꦏꦼꦧꦺꦴꦤꦒꦸꦁ꧇꧑꧖꧇ꦩꦶꦁꦒꦶꦂ꧇꧕꧕꧕꧖꧒꧇ꦤꦺꦴꦩꦺꦴꦂꦠꦼꦭꦺꦥꦺꦴꦤ꧀꧇꧑꧗꧕꧖꧗꧇꧉",
            "ꦗꦭꦤ꧀ꦏꦼꦧꦺꦴꦤꦒꦸꦁ꧇꧑꧘꧇ꦩꦶꦁꦒꦶꦂ꧇꧕꧕꧕꧖꧒꧇ꦤꦺꦴꦩꦺꦴꦂꦠꦼꦭꦺꦥꦺꦴꦤ꧀꧇꧑꧗꧔꧖꧗꧇꧉",
            "ꦗꦭꦤ꧀ꦏꦼꦧꦺꦴꦤꦒꦸꦁ꧇꧑꧖꧇ꦩꦶꦁꦒꦶꦂ꧇꧕꧕꧕꧖꧒꧇ꦤꦺꦴꦩꦺꦴꦂꦠꦼꦭꦺꦥꦺꦴꦤ꧀꧇꧙꧗꧕꧖꧗꧇꧉",
            "ꦗꦭꦤ꧀ꦏꦼꦧꦺꦴꦤꦒꦸꦁ꧇꧑꧘꧇ꦩꦶꦁꦒꦶꦂ꧇꧕꧕꧕꧖꧒꧇ꦤꦺꦴꦩꦺꦴꦂꦠꦼꦭꦺꦥꦺꦴꦤ꧀꧇꧑꧗꧕꧖꧗꧇꧉"
        ],
        correct: 0,
        explanation: "Jawaban a benar karena angka 16, 55562, dan 17567 ditulis dengan tepat"
    }
];

// ==================== VARIABEL GLOBAL ====================

let currentLevel = null;
let currentQuestion = 0;
let score = 0;
let userAnswers = [];
let isGameActive = false;

// ==================== FUNGSI UTILITAS ====================

// Fungsi untuk mengacak array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Fungsi untuk mengubah tampilan layar
function showScreen(screenId) {
    if (isGameActive && screenId !== 'gladhen' && screenId !== 'medal') {
        if (confirm('Panjenengan sampun miwiti gladhen. Menapa panjenengan badhe medal? Jawaban panjenengan badhe ilang.')) {
            isGameActive = false;
        } else {
            return;
        }
    }

    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    const target = document.getElementById(screenId);
    if (target) target.classList.add('active');
}

// ==================== LEVEL 1 GAME (KALIMAT RUMPANG - DRAG & DROP DENGAN PENGECOH) - "28 OKTOBER" ====================

function startLevel1Game() {
    currentLevel = '1';
    currentQuestion = 0;
    score = 0;
    isGameActive = true;
    userAnswers = new Array(level1Data.length).fill([]);
    
    const gameArea = document.getElementById('game-area');
    if (gameArea) {
        gameArea.innerHTML = '';
        showLevel1Question();
    }
}

function showLevel1Question() {
    const gameArea = document.getElementById('game-area');
    if (!gameArea) return;

    const questionData = level1Data[currentQuestion];
    const totalQuestions = level1Data.length;
    
    // Ambil potongan aksara untuk soal ini
    const pieces = questionData.pieces || [];
    const shuffledPieces = shuffleArray([...pieces]);
    
    // Ambil jawaban user jika sudah ada
    const userAnswer = userAnswers[currentQuestion] || [];

    const gameHTML = `
        <div class="level1-game">
            <div class="question-number">Pertanyaan ${currentQuestion + 1} / ${totalQuestions}</div>
            
            <div class="question-text">
                <h3>Isi bagian yang kosong dengan jawaban yang tepat:</h3>
                <div class="latin-question">"${questionData.latinQuestion}"</div>
                <div class="blank-info" style="margin-top: 10px; font-style: italic; color: #666;">
                    (Isian: ${questionData.blankPosition})
                </div>
            </div>

            <div class="jawa-question-container" style="background: #f8f9fa; padding: 20px; border-radius: 10px; margin: 20px 0; text-align: center;">
                <h4 style="color: #d63384; margin-bottom: 10px;">Kalimat dalam Aksara Jawa:</h4>
                <div class="jawa-question" style="font-size: 1.8rem; font-family: 'Noto Sans Javanese', sans-serif; line-height: 1.5;">
                    ${questionData.jawaQuestion.replace(/____/g, '<span class="blank-spot" style="display: inline-block; min-width: 100px; height: 40px; border: 2px dashed #d63384; border-radius: 5px; margin: 0 5px; vertical-align: middle;"></span>')}
                </div>
            </div>

            <div class="character-pieces">
                ${shuffledPieces.map((piece, index) => `
                    <div class="character-piece draggable" 
                         draggable="true" 
                         data-piece="${piece}" 
                         id="piece-${index}">
                        ${piece}
                    </div>
                `).join('')}
            </div>

            <div class="answer-info">
                <p><small>Tarik dan lepas potongan aksara Jawa ke bagian yang kosong</small></p>
            </div>

            <div class="navigation-buttons">
                ${currentQuestion > 0 ? '<button id="prev-question" class="btn-secondary">Sebelumnya</button>' : '<button class="btn-secondary" disabled>Sebelumnya</button>'}
                ${currentQuestion < totalQuestions - 1 ? '<button id="next-question" class="btn-primary">Berikutnya</button>' : '<button id="submit-answers" class="btn-primary">Kumpulkan</button>'}
            </div>
        </div>
    `;

    gameArea.innerHTML = gameHTML;
    setupLevel1DragAndDrop();
    setupLevel1Navigation();
}

function setupLevel1DragAndDrop() {
    const draggables = document.querySelectorAll('.character-piece');
    const blankSpots = document.querySelectorAll('.blank-spot');
    
    let draggedItem = null;

    draggables.forEach(draggable => {
        draggable.addEventListener('dragstart', function(e) {
            draggedItem = this;
            this.classList.add('dragging');
            try { 
                e.dataTransfer.setData('text/plain', this.getAttribute('data-piece')); 
            } catch (err) {}
        });

        draggable.addEventListener('dragend', function() {
            this.classList.remove('dragging');
            draggedItem = null;
        });
    });

    blankSpots.forEach(spot => {
        spot.addEventListener('dragover', function(e) { 
            e.preventDefault(); 
        });

        spot.addEventListener('dragenter', function(e) { 
            e.preventDefault(); 
            this.style.backgroundColor = 'rgba(214, 51, 132, 0.1)';
        });

        spot.addEventListener('dragleave', function() { 
            this.style.backgroundColor = '';
        });

        spot.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.backgroundColor = '';

            if (!draggedItem) return;

            const piece = draggedItem.getAttribute('data-piece');
            
            // Hapus konten sebelumnya jika ada
            this.innerHTML = '';
            
            // Tambahkan potongan baru
            const pieceElement = document.createElement('span');
            pieceElement.className = 'filled-answer';
            pieceElement.textContent = piece;
            pieceElement.setAttribute('data-piece', piece);
            
            // Tambahkan event untuk menghapus potongan jika diklik
            pieceElement.addEventListener('click', function() {
                this.remove();
                // Tampilkan kembali potongan di area potongan
                const hiddenPiece = document.querySelector(`.character-piece[data-piece="${piece}"]`);
                if (hiddenPiece) {
                    hiddenPiece.style.display = 'block';
                }
                saveLevel1Answer();
            });

            this.appendChild(pieceElement);
            draggedItem.style.display = 'none';
            saveLevel1Answer();
        });
    });
}

function saveLevel1Answer() {
    const blankSpots = document.querySelectorAll('.blank-spot');
    const answerPieces = Array.from(blankSpots).map(spot => {
        const filled = spot.querySelector('.filled-answer');
        return filled ? filled.getAttribute('data-piece') : '';
    });
    
    userAnswers[currentQuestion] = answerPieces;
}

function setupLevel1Navigation() {
    const prevBtn = document.getElementById('prev-question');
    const nextBtn = document.getElementById('next-question');
    const submitBtn = document.getElementById('submit-answers');

    if (prevBtn && !prevBtn.disabled) {
        prevBtn.addEventListener('click', () => {
            saveLevel1Answer();
            currentQuestion--;
            showLevel1Question();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            saveLevel1Answer();
            currentQuestion++;
            showLevel1Question();
        });
    }

    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            saveLevel1Answer();
            checkAllLevel1Answers();
        });
    }
}

function checkAllLevel1Answers() {
    let correctCount = 0;
    const feedbacks = [];

    level1Data.forEach((questionData, index) => {
        const userAnswerPieces = userAnswers[index] || [];
        const userAnswerString = userAnswerPieces.join(' ');
        const isCorrect = userAnswerString === questionData.correctAnswer;
        
        if (isCorrect) {
            correctCount++;
        }

        feedbacks.push({
            latinQuestion: questionData.latinQuestion,
            jawaQuestion: questionData.jawaQuestion,
            blankPosition: questionData.blankPosition,
            userAnswer: userAnswerString || '(boten diisi)',
            correctAnswer: questionData.correctAnswer,
            fullSentence: questionData.fullSentence,
            isCorrect: isCorrect,
            explanation: questionData.explanation
        });
    });

    score = correctCount;
    showLevel1Result(feedbacks, correctCount);
}

function showLevel1Result(feedbacks, correctCount) {
    const gameArea = document.getElementById('game-area');
    if (!gameArea) return;

    const totalQuestions = level1Data.length;
    const percentage = Math.round((correctCount / totalQuestions) * 100);

    let message = '';
    let achievement = '';

    if (percentage >= 80) {
        message = 'Sugeng, panjenengan sampun menguasai materi!';
        achievement = 'Master of Angka Jawa';
    } else if (percentage >= 60) {
        message = 'Lumayan, terus belajar!';
        achievement = 'Apprentice Learner';
    } else {
        message = 'Mangga sinau maneh!';
        achievement = 'Persistent Student';
    }

    let resultHTML = `
        <div class="game-result">
            <h2>Hasil Gladhen Level 1</h2>
            <p>Panjenengan sampun mangsuli ${totalQuestions} pitakonan</p>
            <p>Jawaban bener: ${correctCount} saking ${totalQuestions}</p>
            <p>Skor: ${percentage}%</p>
            <p><strong>${message}</strong></p>
            ${achievement ? `<div class="achievement-badge">🏆 ${achievement}</div>` : ''}
    `;

    feedbacks.forEach((feedback, index) => {
        const filledJawaQuestion = feedback.jawaQuestion.replace(/____/g, 
            `<span style="background: ${feedback.isCorrect ? '#d4edda' : '#f8d7da'}; padding: 2px 5px; border-radius: 3px; border: 1px solid ${feedback.isCorrect ? '#c3e6cb' : '#f5c6cb'};"><strong>${feedback.userAnswer || '____'}</strong></span>`
        );

        resultHTML += `
            <div class="feedback-item ${feedback.isCorrect ? 'correct' : 'incorrect'}" style="margin: 15px 0; padding: 15px; border-radius: 8px; background: ${feedback.isCorrect ? '#d4edda' : '#f8d7da'}; border: 1px solid ${feedback.isCorrect ? '#c3e6cb' : '#f5c6cb'};">
                <strong>Pertanyaan ${index + 1}:</strong> ${feedback.latinQuestion}
                <div style="margin-top: 5px; font-style: italic; color: #666;">
                    Isian: ${feedback.blankPosition}
                </div>
                <div style="margin-top: 10px;">
                    <strong>Jawaban Panjenengan:</strong> <span class="jawa-text">${feedback.userAnswer}</span>
                </div>
                <div style="margin-top: 5px;">
                    <strong>Jawaban Sing Bener:</strong> <span class="jawa-text">${feedback.correctAnswer}</span>
                </div>
                <div style="margin-top: 10px; padding: 10px; background: white; border-radius: 5px;">
                    <strong>Kalimat Lengkap:</strong><br>
                    <span class="jawa-text" style="font-size: 1.2rem;">${filledJawaQuestion}</span>
                </div>
                ${feedback.explanation ? `<div style="margin-top: 5px; font-style: italic;">${feedback.explanation}</div>` : ''}
            </div>
        `;
    });

    resultHTML += `
            <div class="result-buttons">
                <button id="play-again-level1" class="btn-primary">Gladhen Maneh</button>
                <button id="back-to-menu-level1" class="btn-secondary">Kembali Menu</button>
            </div>
        </div>
    `;

    gameArea.innerHTML = resultHTML;

    const playAgainBtn = document.getElementById('play-again-level1');
    const backToMenuBtn = document.getElementById('back-to-menu-level1');

    if (playAgainBtn) {
        playAgainBtn.addEventListener('click', () => {
            startLevel1Game();
        });
    }

    if (backToMenuBtn) {
        backToMenuBtn.addEventListener('click', () => {
            isGameActive = false;
            showScreen('gladhen');
        });
    }
}

// ==================== LEVEL 2 GAME (DRAG & DROP) - "AKU TUKU 2 BUKU" ====================

function startLevel2Game() {
    currentLevel = '2';
    currentQuestion = 0;
    score = 0;
    isGameActive = true;
    userAnswers = new Array(level2Data.length).fill([]);
    
    const gameArea = document.getElementById('game-area');
    if (gameArea) {
        gameArea.innerHTML = '';
        showLevel2Question();
    }
}

function showLevel2Question() {
    const gameArea = document.getElementById('game-area');
    if (!gameArea) return;

    const questionData = level2Data[currentQuestion];
    const totalQuestions = level2Data.length;
    
    // Ambil potongan aksara untuk soal ini
    const pieces = questionData.pieces || [];
    const shuffledPieces = shuffleArray([...pieces]);
    
    // Ambil jawaban user jika sudah ada
    const userAnswer = userAnswers[currentQuestion] || [];

    const gameHTML = `
        <div class="level2-game">
            <div class="question-number">Pertanyaan ${currentQuestion + 1} / ${totalQuestions}</div>
            <div class="question-text">
                <h3>Susun potongan aksara Jawa berikut untuk membentuk kalimat:</h3>
                <div class="latin-question">"${questionData.question}"</div>
            </div>
            
            <div class="character-pieces">
                ${shuffledPieces.map((piece, index) => `
                    <div class="character-piece draggable" 
                         draggable="true" 
                         data-piece="${piece}" 
                         id="piece-${index}">
                        ${piece}
                    </div>
                `).join('')}
            </div>

            <div class="answer-area" id="answer-area">
                <div class="answer-structure" id="answer-structure">
                    ${userAnswer.length > 0 ? 
                        userAnswer.map(piece => `<div class="answer-piece">${piece}</div>`).join('') : 
                        '<span class="drop-text">Taruh potongan aksara Jawa di sini</span>'
                    }
                </div>
            </div>

            <div class="answer-info">
                <p><small>Susun potongan aksara untuk membentuk kalimat yang benar</small></p>
            </div>

            <div class="navigation-buttons">
                ${currentQuestion > 0 ? '<button id="prev-question" class="btn-secondary">Sebelumnya</button>' : '<button class="btn-secondary" disabled>Sebelumnya</button>'}
                ${currentQuestion < totalQuestions - 1 ? '<button id="next-question" class="btn-primary">Berikutnya</button>' : '<button id="submit-answers" class="btn-primary">Kumpulkan</button>'}
            </div>
        </div>
    `;

    gameArea.innerHTML = gameHTML;
    setupLevel2DragAndDrop();
    setupLevel2Navigation();
}

function setupLevel2DragAndDrop() {
    const draggables = document.querySelectorAll('.character-piece');
    const answerArea = document.getElementById('answer-area');
    
    if (!answerArea) return;

    let draggedItem = null;

    draggables.forEach(draggable => {
        draggable.addEventListener('dragstart', function(e) {
            draggedItem = this;
            this.classList.add('dragging');
            try { 
                e.dataTransfer.setData('text/plain', this.getAttribute('data-piece')); 
            } catch (err) {}
        });

        draggable.addEventListener('dragend', function() {
            this.classList.remove('dragging');
            draggedItem = null;
        });
    });

    answerArea.addEventListener('dragover', function(e) { 
        e.preventDefault(); 
    });

    answerArea.addEventListener('dragenter', function(e) { 
        e.preventDefault(); 
        this.classList.add('drag-over'); 
    });

    answerArea.addEventListener('dragleave', function() { 
        this.classList.remove('drag-over'); 
    });

    answerArea.addEventListener('drop', function(e) {
        e.preventDefault();
        this.classList.remove('drag-over');

        if (!draggedItem) return;

        const piece = draggedItem.getAttribute('data-piece');
        addPieceToAnswer(piece);
        draggedItem.style.display = 'none';
        saveLevel2Answer();
    });
}

function addPieceToAnswer(piece) {
    const answerStructure = document.getElementById('answer-structure');
    if (!answerStructure) return;

    // Hapus teks placeholder jika ada
    if (answerStructure.querySelector('.drop-text')) {
        answerStructure.innerHTML = '';
    }

    // Tambahkan potongan baru
    const pieceElement = document.createElement('div');
    pieceElement.className = 'answer-piece';
    pieceElement.textContent = piece;
    pieceElement.setAttribute('data-piece', piece);
    
    // Tambahkan event untuk menghapus potongan jika diklik
    pieceElement.addEventListener('click', function() {
        this.remove();
        // Tampilkan kembali potongan di area potongan
        const hiddenPiece = document.querySelector(`.character-piece[data-piece="${piece}"]`);
        if (hiddenPiece) {
            hiddenPiece.style.display = 'block';
        }
        saveLevel2Answer();
    });

    answerStructure.appendChild(pieceElement);
}

function saveLevel2Answer() {
    const answerStructure = document.getElementById('answer-structure');
    if (!answerStructure) return;

    const answerPieces = Array.from(answerStructure.querySelectorAll('.answer-piece'))
        .map(piece => piece.getAttribute('data-piece'));
    
    userAnswers[currentQuestion] = answerPieces;
}

function setupLevel2Navigation() {
    const prevBtn = document.getElementById('prev-question');
    const nextBtn = document.getElementById('next-question');
    const submitBtn = document.getElementById('submit-answers');

    if (prevBtn && !prevBtn.disabled) {
        prevBtn.addEventListener('click', () => {
            saveLevel2Answer();
            currentQuestion--;
            showLevel2Question();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            saveLevel2Answer();
            currentQuestion++;
            showLevel2Question();
        });
    }

    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            saveLevel2Answer();
            checkAllLevel2Answers();
        });
    }
}

function checkAllLevel2Answers() {
    let correctCount = 0;
    const feedbacks = [];

    level2Data.forEach((questionData, index) => {
        const userAnswerPieces = userAnswers[index] || [];
        const userAnswerString = userAnswerPieces.join('');
        const isCorrect = userAnswerString === questionData.answer;
        
        if (isCorrect) {
            correctCount++;
        }

        feedbacks.push({
            question: questionData.question,
            userAnswer: userAnswerString || '(boten diisi)',
            correctAnswer: questionData.answer,
            isCorrect: isCorrect,
            explanation: questionData.explanation
        });
    });

    score = correctCount;
    showLevel2Result(feedbacks, correctCount);
}

function showLevel2Result(feedbacks, correctCount) {
    const gameArea = document.getElementById('game-area');
    if (!gameArea) return;

    const totalQuestions = level2Data.length;
    const percentage = Math.round((correctCount / totalQuestions) * 100);

    let feedbackHTML = `
        <div class="game-result">
            <h2>Hasil Gladhen Level 2</h2>
            <p>Panjenengan sampun mangsuli ${totalQuestions} pitakonan</p>
            <p>Jawaban bener: ${correctCount} saking ${totalQuestions}</p>
            <p>Skor: ${percentage}%</p>
    `;

    feedbacks.forEach((feedback, index) => {
        feedbackHTML += `
            <div class="feedback-item ${feedback.isCorrect ? 'correct' : 'incorrect'}" style="margin: 15px 0; padding: 15px; border-radius: 8px; background: ${feedback.isCorrect ? '#d4edda' : '#f8d7da'};">
                <strong>Pertanyaan ${index + 1}:</strong> ${feedback.question}
                <div style="margin-top: 10px;">
                    <strong>Jawaban Panjenengan:</strong> <span class="jawa-text">${feedback.userAnswer}</span>
                </div>
                <div style="margin-top: 5px;">
                    <strong>Jawaban Sing Bener:</strong> <span class="jawa-text">${feedback.correctAnswer}</span>
                </div>
                ${feedback.explanation ? `<div style="margin-top: 5px; font-style: italic;">${feedback.explanation}</div>` : ''}
            </div>
        `;
    });

    feedbackHTML += `
            <div class="result-buttons">
                <button id="play-again-level2" class="btn-primary">Gladhen Maneh</button>
                <button id="back-to-menu-level2" class="btn-secondary">Kembali Menu</button>
            </div>
        </div>
    `;

    gameArea.innerHTML = feedbackHTML;

    const playAgainBtn = document.getElementById('play-again-level2');
    const backToMenuBtn = document.getElementById('back-to-menu-level2');

    if (playAgainBtn) {
        playAgainBtn.addEventListener('click', () => {
            startLevel2Game();
        });
    }

    if (backToMenuBtn) {
        backToMenuBtn.addEventListener('click', () => {
            isGameActive = false;
            showScreen('gladhen');
        });
    }
}

// ==================== LEVEL 3 GAME (PILIHAN GANDA) - "UPACARA DINTEN SENIN" ====================

function startLevel3Game() {
    currentLevel = '3';
    currentQuestion = 0;
    score = 0;
    isGameActive = true;
    userAnswers = new Array(level3Data.length).fill(null);
    
    const gameArea = document.getElementById('game-area');
    if (gameArea) {
        gameArea.innerHTML = '';
        showLevel3Question();
    }
}

function showLevel3Question() {
    const gameArea = document.getElementById('game-area');
    if (!gameArea) return;

    const questionData = level3Data[currentQuestion];
    const totalQuestions = level3Data.length;

    let gameHTML = `
        <div class="level3-game">
            <div class="question-number">Pertanyaan ${currentQuestion + 1} / ${totalQuestions}</div>
            <div class="question-text">
                <h3>${questionData.question}</h3>
            </div>
            <div class="options">
    `;

    questionData.options.forEach((option, index) => {
        const isSelected = userAnswers[currentQuestion] === index;
        gameHTML += `
            <div class="option ${isSelected ? 'selected' : ''}" data-index="${index}">
                <div class="option-content">
                    <span class="option-letter">${String.fromCharCode(65 + index)}</span>
                    <span class="option-text jawa-text">${option}</span>
                </div>
            </div>
        `;
    });

    gameHTML += `</div>`;

    gameHTML += `
        <div class="navigation-buttons" style="margin-top: 20px;">
            ${currentQuestion > 0 ? '<button id="prev-question" class="btn-secondary">Sebelumnya</button>' : '<button class="btn-secondary" disabled>Sebelumnya</button>'}
            ${currentQuestion < totalQuestions - 1 ? '<button id="next-question" class="btn-primary">Berikutnya</button>' : '<button id="submit-answers" class="btn-primary">Kumpulkan</button>'}
        </div>
    `;

    gameArea.innerHTML = gameHTML;

    // Setup event listeners untuk pilihan
    setupLevel3OptionListeners();
    
    // Setup event listeners untuk navigasi
    setupLevel3Navigation();
}

function setupLevel3OptionListeners() {
    document.querySelectorAll('.option').forEach(option => {
        option.addEventListener('click', function() {
            const selectedIndex = parseInt(this.getAttribute('data-index'));
            userAnswers[currentQuestion] = selectedIndex;
            
            // Hapus kelas selected dari semua opsi
            document.querySelectorAll('.option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Tambah kelas selected ke opsi yang dipilih
            this.classList.add('selected');
        });
    });
}

function setupLevel3Navigation() {
    const prevBtn = document.getElementById('prev-question');
    const nextBtn = document.getElementById('next-question');
    const submitBtn = document.getElementById('submit-answers');

    if (prevBtn && !prevBtn.disabled) {
        prevBtn.addEventListener('click', () => {
            currentQuestion--;
            showLevel3Question();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentQuestion++;
            showLevel3Question();
        });
    }

    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            checkAllLevel3Answers();
        });
    }
}

function checkAllLevel3Answers() {
    let correctCount = 0;
    const feedbacks = [];

    level3Data.forEach((questionData, index) => {
        const userAnswerIndex = userAnswers[index];
        const isCorrect = userAnswerIndex === questionData.correct;
        
        if (isCorrect) {
            correctCount++;
        }

        feedbacks.push({
            question: questionData.question,
            userAnswer: userAnswerIndex !== null ? questionData.options[userAnswerIndex] : '(boten diisi)',
            correctAnswer: questionData.options[questionData.correct],
            isCorrect: isCorrect,
            explanation: questionData.explanation
        });
    });

    score = correctCount;
    showLevel3Result(feedbacks, correctCount);
}

// ==================== DEKORASI & AUDIO ====================

function createFloatingAksara() {
    const aksaraCharacters = [
        'ꦲ', 'ꦤ', 'ꦕ', 'ꦫ', 'ꦏ', 'ꦢ', 'ꦠ', 'ꦱ', 'ꦮ', 'ꦭ',
        'ꦥ', 'ꦝ', 'ꦗ', 'ꦪ', 'ꦚ', 'ꦩ', 'ꦒ', 'ꦧ', 'ꦛ', 'ꦔ'
    ];
    
    const classNames = [
        'ha', 'na', 'ca', 'ra', 'ka', 'da', 'ta', 'sa', 'wa', 'la',
        'pa', 'dha', 'ja', 'ya', 'nya', 'ma', 'ga', 'ba', 'tha', 'nga'
    ];
    
    aksaraCharacters.forEach((char, index) => {
        const aksaraElement = document.createElement('div');
        aksaraElement.className = `floating-aksara ${classNames[index]}`;
        aksaraElement.textContent = char;
        aksaraElement.style.fontFamily = "'Noto Sans Javanese', sans-serif";
        document.body.appendChild(aksaraElement);
    });
}

function createMusicFAB() {
    const musicFAB = document.createElement('button');
    musicFAB.className = 'music-fab';
    musicFAB.innerHTML = '🎵';
    musicFAB.title = 'Toggle Music';
    
    musicFAB.addEventListener('click', function() {
        const audio = document.getElementById('backsound');
        if (audio.paused) {
            audio.play();
            this.innerHTML = '🎵';
            this.style.background = 'linear-gradient(135deg, #ff8fab, #d63384)';
        } else {
            audio.pause();
            this.innerHTML = '🔇';
            this.style.background = 'linear-gradient(135deg, #6c757d, #5a6268)';
        }
    });
    
    document.body.appendChild(musicFAB);
}

// ==================== EVENT LISTENERS ====================

document.addEventListener('DOMContentLoaded', function() {
    // Tombol Wiwit di kaca pembuka
    const wiwitBtn = document.getElementById('wiwit-btn');
    if (wiwitBtn) wiwitBtn.addEventListener('click', () => showScreen('menu-utama'));

    // Tombol Medal di menu utama
    const medalBtn = document.getElementById('medal-btn');
    if (medalBtn) medalBtn.addEventListener('click', () => {
        if (isGameActive) {
            if (confirm('Panjenengan sampun miwiti gladhen. Menapa panjenengan badhe medal? Jawaban panjenengan badhe ilang.')) {
                isGameActive = false;
                showScreen('medal');
            }
        } else {
            showScreen('medal');
        }
    });

    // Tombol konfirmasi keluar
    const confirmExitBtn = document.getElementById('confirm-exit');
    if (confirmExitBtn) confirmExitBtn.addEventListener('click', () => {
        isGameActive = false;
        showScreen('thank-you');
    });

    // Tombol batal keluar
    const cancelExitBtn = document.getElementById('cancel-exit');
    if (cancelExitBtn) cancelExitBtn.addEventListener('click', () => {
        showScreen('menu-utama');
    });

    // Tombol mulai ulang
    const restartBtn = document.getElementById('restart-btn');
    if (restartBtn) restartBtn.addEventListener('click', () => {
        isGameActive = false;
        showScreen('pembuka');
    });

    // Menu item di menu utama
    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('click', function() {
            if (isGameActive) {
                if (confirm('Panjenengan sampun miwiti gladhen. Menapa panjenengan badhe medal? Jawaban panjenengan badhe ilang.')) {
                    isGameActive = false;
                    const target = this.getAttribute('data-target');
                    showScreen(target);
                }
            } else {
                const target = this.getAttribute('data-target');
                showScreen(target);
            }
        });
    });

    // Tombol kembali
    document.querySelectorAll('.back-btn').forEach(button => {
        button.addEventListener('click', () => {
            if (isGameActive) {
                if (confirm('Panjenengan sampun miwiti gladhen. Menapa panjenengan badhe medal? Jawaban panjenengan badhe ilang.')) {
                    isGameActive = false;
                    showScreen('menu-utama');
                }
            } else {
                showScreen('menu-utama');
            }
        });
    });

   // Level selector di kaca gladhen - DIPERBAIKI
document.querySelectorAll('.level-card').forEach(card => {
    card.addEventListener('click', function() {
        const level = this.getAttribute('data-level');
        if (level === '1') {
            startLevel1Game(); // Kalimat Rumpang (28 Oktober)
        } else if (level === '2') {
            startLevel2Game(); // Drag & Drop (Aku tuku 2 buku)
        } else if (level === '3') {
            startLevel3Game(); // Pilihan Ganda (Upacara dinten senin)
        } 
    });
});

    // Quiz button
    const quizBtn = document.getElementById('quiz-btn');
    if (quizBtn) {
        quizBtn.addEventListener('click', function() {
            if (isGameActive) {
                if (confirm('Panjenengan sampun miwiti gladhen. Menapa panjenengan badhe medal? Jawaban panjenengan badhe ilang.')) {
                    isGameActive = false;
                    window.open('https://wayground.com/join?gc=32875434', '_blank');
                }
            } else {
                window.open('https://wayground.com/join?gc=32875434', '_blank');
            }
        });
    }

    // Audio background
    const audio = document.getElementById('backsound');
    const volumeSlider = document.getElementById('volume-slider');
    const volumeIcon = document.getElementById('volume-icon');

    if (audio && volumeSlider) {
        audio.volume = volumeSlider.value;
    }

    document.body.addEventListener('click', function() {
        if (audio && audio.paused) {
            audio.play().catch(()=>{});
        }
    }, { once: true });

    if (volumeSlider) {
        volumeSlider.addEventListener('input', function() {
            if (audio) audio.volume = this.value;
            if (volumeIcon) {
                if (this.value == 0) {
                    volumeIcon.textContent = '🔇';
                } else if (this.value < 0.5) {
                    volumeIcon.textContent = '🔉';
                } else {
                    volumeIcon.textContent = '🔊';
                }
            }
        });
    }

    if (volumeIcon) {
        volumeIcon.addEventListener('click', function() {
            if (audio && volumeSlider) {
                if (audio.volume > 0) {
                    audio.volume = 0;
                    volumeSlider.value = 0;
                    volumeIcon.textContent = '🔇';
                } else {
                    audio.volume = 1;
                    volumeSlider.value = 1;
                    volumeIcon.textContent = '🔊';
                }
            }
        });
    }

    createFloatingAksara();
    createMusicFAB();
    showScreen('pembuka');
});

document.addEventListener('visibilitychange', function() {
    const audio = document.getElementById('backsound');
    if (audio) {
        if (document.hidden) {
            audio.pause();
        } else {
            if (!audio.paused) {
                audio.play().catch(() => {});
            }
        }
    }
});

window.addEventListener('beforeunload', function() {
    const audio = document.getElementById('backsound');
    if (audio) {
        audio.pause();
    }
});