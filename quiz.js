function checkAnswer() {
  const radioButton = document.querySelectorAll('[name="quiz"]');
  const textStatus = document.querySelector("#feedback");
  let userAnswer;
  const correctAnswer = "4"; // radio values are strings
  radioButton.forEach((answer) => {
    if (answer.checked) {
      userAnswer = answer.value;
    }
  });
  if (userAnswer === undefined) {
    textStatus.textContent = "Please choose an answer first.";
    textStatus.className = "feedback-warn";
  } else if (userAnswer === correctAnswer) {
    textStatus.textContent = "Correct! Well done.";
    textStatus.className = "feedback-correct";
  } else {
    textStatus.textContent = "That's incorrect. Try again!";
    textStatus.className = "feedback-wrong";
  }
}
const submitButton = document.getElementById("submit-answer");
submitButton.addEventListener("click", checkAnswer);
