const url = "https://api.adviceslip.com/advice";
let adviceHeader = document.querySelector(".advice__header");
let adviceParagraph = document.querySelector(".advice__paragraph");
const adviceButton = document.querySelector(".advice__button");
let isTyping = false;
async function adviceRequest(url) {
  try {
    const response = await fetch(url);
    const result = await response.json();
    console.log(result.slip);
    setAdvice(result.slip);
  } catch (error) {
    console.error(error);
  }
}
function typeText(element, text, speed = 40) {
  if (isTyping) return;
  isTyping = true;
  adviceButton.disabled = true;
  adviceButton.classList.add("advice__button--disabled");
  element.textContent = `“`;
  let index = 0;

  const interval = setInterval(() => {
    element.textContent += text[index];
    index++;

    if (index === text.length) {
      element.textContent += `”`;
      clearInterval(interval);
      adviceButton.disabled = false;
      adviceButton.classList.remove("advice__button--disabled");
    }
  }, speed);
  isTyping = false;
}

function setAdvice(result) {
  adviceHeader.innerText = `Advice #${result.id}`;
  typeText(adviceParagraph, result.advice);
}
adviceButton.disabled = true;
adviceButton.classList.add("advice__button--disabled");
adviceRequest(url);
adviceButton.addEventListener("click", () => {
  adviceRequest(url);
  adviceButton.disabled = true;
});
