const questions = [
    {
        prompt: "Which keyword is used to declare a variable in JavaScript?",
        choices: ["let", "make", "int", "letvar"],
        answer: 0
    },
    {
        prompt: "Which array method adds an item to the end of an array?",
        choices: ["shift()", "push()", "unshift()", "pop"],
        answer: 1
    },
    {
        prompt: "Which loop always runs at least once?",
        choices: ["for", "while", "do...while", "loop"],
        answer: 2
    },
    {
        prompt: "Which operator gives the remainder of a division?",
        choices: ["%", "/", "*", "//"],
        answer: 0
    },
    {
        prompt: "Which keyword is used to create a function?",
        choices: ["def", "method", "function", "func"],
        answer: 2
    },
    {
        prompt: "What does the 'length' property of an array return?",
        choices: ["Total number of element", "The last element", "The first element", "The index of the last item"],
        answer: 0
    },
    {
        prompt: "Which loop is best when you know exactly how many times you want to run it?",
        choices: ["While loop", "for loop", "do...while loop", "switch loop"],
        answer: 1
    },
    {
        prompt: "How do you call a function named 'greet'?",
        choices: ["call greet", "greet()", "run greet", "execute.greet"],
        answer: 1
    },
    {
        prompt: "Which of these creates an empty array?",
        choices: ["let arr = []", "let arr = {}", "let arr = empty", "let arr = null"],
        answer: 0
    },
    {
        prompt: "What keyword stops a loop immediately?",
        choices: ["exit", "return", "break", "stop"],
        answer: 2
    }
];
console.log(questions);

function askQuestion(question) {
    let questionText = question.prompt + "\n";
    for (let i = 0; i < question.choices.length; i++) {
        questionText += i + ": " + question.choices[i] + "\n";
    }
    let userAnswer = prompt(questionText + "Enter the number of your answer:");
    userAnswer = Number(userAnswer);
    if (userAnswer === question.answer) {
        alert("Correct");
        return true;
    } else {
        alert("Incorrect! The correct answer was: " + question.choices[question.answer]);
        return false;
    }
}

function startQuiz() {
    let score = 0;
    let missedQuestions = [];

    for (let i = 0; i < questions.length; i++) {
        let correct = askQuestion(questions[i]);
        if (correct) {
            score = score + 1;
        } else {
            missedQuestions.push(questions[i]);
        }
    }

    let summary = "Quiz finished!\nYou got " + score + " out of " + questions.length + " questions correct.\n";

    if (missedQuestions.length > 0) {
        summary += "\nYou missed the following questions:\n";
        for (let i = 0; i < missedQuestions.length; i++) {
            summary +=
                "\n" +
                (i + 1) + ". " + missedQuestions[i].prompt +
                "\nCorrect answer: " + missedQuestions[i].choices[missedQuestions[i].answer] + "\n";
        }
    } else {
        summary += "\nYou got all questions correct!";
    }

    alert(summary);
    
    let nextAction = prompt("What would you like to do next?\n1: Retry missed questions\n2: Replay full quiz\n3: Quit");

    if (nextAction === "1" && missedQuestions.length > 0) {
        startQuiz(missedQuestions);
    } else if (nextAction === "2") {
        startQuiz(questions);
    } else {
        alert("Thanks for playing! Goodbye!");
    }
}
startQuiz();
