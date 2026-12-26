var form = document.getElementById("quiz-form");
var result = document.getElementById("quiz-result");
var answers = ["b", "a", "c", "a", "b", "a", "c", "a", "b", "a"];
var answerText = [
    "Le Web est un service qui fonctionne grâce au réseau Internet.",
    "Le contenu d'un site dynamique peut changer selon les données ou les actions de l'utilisateur.",
    "JavaScript ajoute des comportements et de l'interactivité.",
    "<main>",
    "href",
    "<form>",
    ".carte",
    "Contenu, padding, bordure et marge.",
    "click",
    "if"
];

form.addEventListener("submit", function (event) {
    event.preventDefault();

    var score = 0;
    var unanswered = 0;

    for (var i = 0; i < answers.length; i++) {
        var questionNumber = i + 1;
        var selected = form.querySelector('input[name="q' + questionNumber + '"]:checked');
        var feedback = document.getElementById("feedback-q" + questionNumber);
        var isCorrect = selected !== null && selected.value === answers[i];

        if (isCorrect) {
            score++;
        } else {
            if (!selected) {
                unanswered++;
            }
        }

        showFeedback(feedback, isCorrect, answerText[i]);
    }

    result.textContent = "Votre score : " + score + " / " + answers.length + ". " +
        unanswered + " question(s) sans réponse.";
    result.className = "resultat quiz-result visible";
});

form.addEventListener("reset", function () {
    for (var i = 1; i <= answers.length; i++) {
        var feedback = document.getElementById("feedback-q" + i);
        feedback.textContent = "";
        feedback.className = "quiz-feedback";
    }

    result.textContent = "";
    result.className = "resultat quiz-result";
});

function showFeedback(feedback, isCorrect, correctAnswer) {
    if (isCorrect) {
        feedback.textContent = "Correct !";
        feedback.className = "quiz-feedback correct";
    } else {
        feedback.textContent = "Incorrect. Bonne réponse : " + correctAnswer;
        feedback.className = "quiz-feedback incorrect";
    }
}
