const quizQuestions = [
    { question: "What is the chemical formula of water?", answer: "H2O" },
    { question: "Which gas do humans need for respiration?", answer: "Oxygen" },
    { question: "What is the nearest star to Earth?", answer: "Sun" },
    { question: "How many bones are in a typical adult human body?", answer: "206" },
    { question: "Which force pulls objects towards Earth?", answer: "Gravity" }
];

function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);

        if (userAnswer !== null &&
            userAnswer.toLowerCase().trim() === quizQuestions[i].answer.toLowerCase().trim()) {
            score++;
            alert("Correct!");
        } else {
            alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
        }
    }

    alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length);
}

runQuiz();