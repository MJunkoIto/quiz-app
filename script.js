const quizData = [
    {
        question: "日本の首都はどこですか？",
        choices: ["大阪", "東京", "京都", "名古屋"],
        answer: 1
    },
    {
        question: "水は何度で沸騰しますか？（標準気圧下）",
        choices: ["50℃", "80℃", "100℃", "120℃"],
        answer: 2
    },
    {
        question: "地球は何番目の惑星ですか？（太陽系）",
        choices: ["2番目", "3番目", "4番目", "5番目"],
        answer: 1
    },
    {
        question: "1年は何日ですか？（うるう年を除く）",
        choices: ["356日", "360日", "365日", "366日"],
        answer: 2
    },
    {
        question: "日本の紙幣で一番高額なものは？",
        choices: ["1,000円札", "5,000円札", "10,000円札", "2,000円札"],
        answer: 2
    },
    {
        question: "日本で一番高い山は？",
        choices: ["富士山", "北岳", "槍ヶ岳", "穂高岳"],
        answer: 0
    },
    {
        question: "世界で一番長い川は？",
        choices: ["ナイル川", "アマゾン川", "長江", "ミシシッピ川"],
        answer: 0
    },
    {
        question: "日本の国鳥は？",
        choices: ["キジ", "ツル", "ハト", "スズメ"],
        answer: 0
    },
    {
        question: "元素記号Hは何の元素？",
        choices: ["ヘリウム", "水素", "ハフニウム", "ホウ素"],
        answer: 1
    },
    {
        question: "オリンピックは何年ごとに開催される？",
        choices: ["2年", "3年", "4年", "5年"],
        answer: 2
    }
];

let currentQuiz = 0;
let score = 0;

const quizEl = document.getElementById('quiz');
const nextBtn = document.getElementById('next-btn');
const scoreEl = document.getElementById('score');

function showQuiz() {
    const q = quizData[currentQuiz];
    let html = `<div class="question">${q.question}</div><div class="choices">`;
    q.choices.forEach((choice, idx) => {
        html += `<button class="choice-btn" onclick="selectAnswer(${idx})">${choice}</button>`;
    });
    html += '</div>';
    quizEl.innerHTML = html;
    nextBtn.style.display = 'none';
    scoreEl.style.display = 'none';
}

window.selectAnswer = function(idx) {
    const q = quizData[currentQuiz];
    const buttons = document.querySelectorAll('.choice-btn');
    buttons.forEach(btn => btn.disabled = true);
    if (idx === q.answer) {
        buttons[idx].classList.add('correct');
        quizEl.insertAdjacentHTML('beforeend', '<div class="correct">正解！</div>');
        score++;
    } else {
        buttons[idx].classList.add('incorrect');
        buttons[q.answer].classList.add('correct');
        quizEl.insertAdjacentHTML('beforeend', '<div class="incorrect">不正解</div>');
    }
    nextBtn.style.display = 'inline-block';
}

nextBtn.addEventListener('click', () => {
    currentQuiz++;
    if (currentQuiz < quizData.length) {
        showQuiz();
    } else {
        showScore();
    }
});

function showScore() {
    quizEl.innerHTML = '';
    scoreEl.style.display = 'block';
    scoreEl.innerHTML = `あなたのスコアは <strong>${score} / ${quizData.length}</strong> です。<br><br>` +
        `<button id="retry-btn" class="choice-btn" style="margin-top:16px;">もう一度挑戦する</button>`;
    nextBtn.style.display = 'none';
    document.getElementById('retry-btn').onclick = restartQuiz;
}

function restartQuiz() {
    currentQuiz = 0;
    score = 0;
    showQuiz();
}

// 初期表示
showQuiz();
