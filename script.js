const quizData = [
    {
        question: "お客様に最初に声をかけるときの正しい挨拶はどれですか？",
        choices: ["いらっしゃいませ", "こんにちは", "どうも", "お疲れ様です"],
        answer: 0
    },
    {
        question: "お客様から道を尋ねられたとき、最も適切な対応はどれですか？",
        choices: ["忙しいので断る", "分からない場合は他のスタッフに聞く", "適当に答える", "無視する"],
        answer: 1
    },
    {
        question: "お客様に商品をおすすめするときの言葉遣いで正しいものは？",
        choices: ["これ買った方がいいですよ", "こちらはいかがでしょうか", "安いですよ", "好きにしてください"],
        answer: 1
    },
    {
        question: "お客様が怒っているとき、まず最初にすべきことは？",
        choices: ["言い返す", "無視する", "謝罪し話をよく聞く", "他の客を優先する"],
        answer: 2
    },
    {
        question: "レジでお釣りを渡すときの正しいマナーは？",
        choices: ["片手で渡す", "お客様の目を見て両手で渡す", "無言で渡す", "投げるように渡す"],
        answer: 1
    },
    {
        question: "お客様が商品を落としたときの対応として正しいものは？",
        choices: ["拾って何も言わず返す", "拾って『どうぞ』と丁寧に渡す", "見て見ぬふりをする", "注意する"],
        answer: 1
    },
    {
        question: "お客様が困っていそうなとき、どう声をかけるのが適切ですか？",
        choices: ["何も言わない", "『お困りですか？』と声をかける", "遠くから見ている", "他のスタッフに任せる"],
        answer: 1
    },
    {
        question: "お客様が帰るときの正しい挨拶はどれですか？",
        choices: ["さようなら", "ありがとうございました", "またね", "バイバイ"],
        answer: 1
    },
    {
        question: "お客様に飲み物を提供するときの正しい順番は？",
        choices: ["自分の好きな順", "お客様の年齢順", "お客様の利き手側から", "どちらでもよい"],
        answer: 2
    },
    {
        question: "接客中に分からないことを聞かれた場合の正しい対応は？",
        choices: ["適当に答える", "分からないと正直に伝え、確認してから答える", "無視する", "他の客に聞く"],
        answer: 1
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
