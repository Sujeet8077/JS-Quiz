// Quiz questions data
const quizQuestions = [
    {
        question: "Inside which HTML element do we put the JavaScript?",
        options: ["<script>", "<javascript>", "<scripting>", "<js>"],
        correctAnswer: 0
    },
    {
        question: "What is the correct syntax for referring to an external script called 'script.js'?",
        options: [
            "<script href='script.js'>",
            "<script name='script.js'>",
            "<script src='script.js'>",
            "<script file='script.js'>"
        ],
        correctAnswer: 2
    },
    {
        question: "How do you write 'Hello World' in an alert box?",
        options: [
            "msgBox('Hello World');",
            "alertBox('Hello World');",
            "msg('Hello World');",
            "alert('Hello World');"
        ],
        correctAnswer: 3
    },
    {
        question: "How do you create a function in JavaScript?",
        options: [
            "function:myFunction()",
            "function myFunction()",
            "function = myFunction()",
            "create myFunction()"
        ],
        correctAnswer: 1
    },
    {
        question: "How to write an IF statement in JavaScript?",
        options: [
            "if i = 5 then",
            "if (i == 5)",
            "if i == 5 then",
            "if i = 5"
        ],
        correctAnswer: 1
    },
    {
        question: "How does a WHILE loop start?",
        options: [
            "while i = 1 to 10",
            "while (i <= 10)",
            "while (i <= 10; i++)",
            "while i <= 10"
        ],
        correctAnswer: 1
    },
    {
        question: "How can you add a comment in JavaScript?",
        options: [
            "// This is a comment",
            "",
            "' This is a comment",
            "* This is a comment *"
        ],
        correctAnswer: 0
    },
    {
        question: "What is the correct way to write a JavaScript array?",
        options: [
            "var colors = (1:'red', 2:'green', 3:'blue')",
            "var colors = ['red', 'green', 'blue']",
            "var colors = 'red', 'green', 'blue'",
            "var colors = 1 = ('red'), 2 = ('green'), 3 = ('blue')"
        ],
        correctAnswer: 1
    },
    {
        question: "Which operator is used to assign a value to a variable?",
        options: ["*", "-", "=", "x"],
        correctAnswer: 2
    },
    {
        question: "What will the following code return: Boolean(10 > 9)",
        options: ["NaN", "false", "true", "undefined"],
        correctAnswer: 2
    }
];

// For demo purposes, duplicate questions to reach 25
while (quizQuestions.length < 25) {
    quizQuestions.push(...quizQuestions.slice(0, 10));
}
quizQuestions.length = 25; // Ensure exactly 25 questions

// Quiz state
let currentQuestionIndex = 0;
let userAnswers = new Array(quizQuestions.length).fill(null);
let score = 0;

// DOM elements
const questionContainer = document.getElementById('question-container');
const resultsContainer = document.getElementById('results-container');
const currentQuestionElement = document.getElementById('current-question');
const questionTextElement = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const prevButton = document.getElementById('prev-btn');
const nextButton = document.getElementById('next-btn');
const progressBar = document.getElementById('progress');
const scoreElement = document.getElementById('score');
const messageElement = document.getElementById('message');
const restartButton = document.getElementById('restart-btn');

// Initialize the quiz
function initQuiz() {
    displayQuestion();
    updateProgressBar();
    updateNavigationButtons();
}

// Display the current question
function displayQuestion() {
    const currentQuestion = quizQuestions[currentQuestionIndex];
    currentQuestionElement.textContent = currentQuestionIndex + 1;
    questionTextElement.textContent = currentQuestion.question;
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    
    // Create new options
    currentQuestion.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('option');
        
        // Add radio button and label
        optionElement.innerHTML = `
            <input type="radio" id="option-${index}" name="option" value="${index}" 
                ${userAnswers[currentQuestionIndex] === index ? 'checked' : ''}>
            <label for="option-${index}">${option.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</label>
        `;
        
        // Check if question was already answered (user used "Previous" button)
        if (userAnswers[currentQuestionIndex] !== null) {
            optionElement.classList.add('answered'); // Prevents hover effect
            optionElement.style.cursor = 'default';
            
            // Show correct and incorrect styling based on previous selection
            if (index === currentQuestion.correctAnswer) {
                optionElement.classList.add('correct');
            } else if (index === userAnswers[currentQuestionIndex]) {
                optionElement.classList.add('incorrect');
            }
        } else {
            // Only add click listener if not answered yet
            optionElement.addEventListener('click', () => selectOption(index, optionElement));
        }
        
        optionsContainer.appendChild(optionElement);
    });
}

// Handle option selection
function selectOption(optionIndex, clickedElement) {
    // Prevent changing answer if already selected
    if (userAnswers[currentQuestionIndex] !== null) return;
    
    userAnswers[currentQuestionIndex] = optionIndex;
    const currentQuestion = quizQuestions[currentQuestionIndex];
    
    // Select the radio button visually
    const radioButton = clickedElement.querySelector('input');
    if(radioButton) radioButton.checked = true;

    // Check answer and calculate score
    const allOptions = optionsContainer.querySelectorAll('.option');
    
    allOptions.forEach((opt, idx) => {
        opt.classList.add('answered'); // Stop hover effects
        opt.style.cursor = 'default';
        
        if (idx === currentQuestion.correctAnswer) {
            opt.classList.add('correct'); // Highlight right answer
        } else if (idx === optionIndex) {
            opt.classList.add('incorrect'); // Highlight wrong selection
        }
    });

    if (optionIndex === currentQuestion.correctAnswer) {
        score++; // Increase score only if correct
    }
    
    // Enable next button
    updateNavigationButtons();
}

// Update navigation buttons state
function updateNavigationButtons() {
    // Previous button
    prevButton.disabled = currentQuestionIndex === 0;
    
    // Next button text
    if (currentQuestionIndex === quizQuestions.length - 1) {
        nextButton.textContent = 'Finish';
    } else {
        nextButton.textContent = 'Next';
    }
    
    // Enable next button only if an option is selected
    nextButton.disabled = userAnswers[currentQuestionIndex] === null;
}

// Update progress bar
function updateProgressBar() {
    const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
    progressBar.style.width = `${progress}%`;
}

// Navigate to next question
function nextQuestion() {
    if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
        updateProgressBar();
        updateNavigationButtons();
    } else {
        // Last question - show results
        showResults();
    }
}

// Navigate to previous question
function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
        updateProgressBar();
        updateNavigationButtons();
    }
}

// Calculate and display results
function showResults() {
    // Score is now calculated automatically during `selectOption`
    scoreElement.textContent = score;
    
    // Set message based on score
    let message = '';
    if (score === quizQuestions.length) {
        message = "Perfect! You're a JavaScript expert!";
    } else if (score >= quizQuestions.length * 0.8) {
        message = "Excellent! You have a strong understanding of JavaScript.";
    } else if (score >= quizQuestions.length * 0.6) {
        message = "Good job! You have a decent knowledge of JavaScript.";
    } else if (score >= quizQuestions.length * 0.4) {
        message = "Not bad! Keep learning to improve your JavaScript skills.";
    } else {
        message = "Keep practicing! JavaScript can be tricky at first.";
    }
    
    messageElement.textContent = message;
    
    // Show results, hide question container
    questionContainer.classList.add('hidden');
    resultsContainer.classList.remove('hidden');
}

// Restart the quiz
function restartQuiz() {
    currentQuestionIndex = 0;
    userAnswers = new Array(quizQuestions.length).fill(null);
    score = 0; // Reset score
    
    // Show question container, hide results
    questionContainer.classList.remove('hidden');
    resultsContainer.classList.add('hidden');
    
    // Reset UI
    initQuiz();
}

// Event listeners
prevButton.addEventListener('click', prevQuestion);
nextButton.addEventListener('click', nextQuestion);
restartButton.addEventListener('click', restartQuiz);

// Initialize the quiz when the page loads
document.addEventListener('DOMContentLoaded', initQuiz);