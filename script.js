const url = "https://api.adviceslip.com/advice";
let adviceHeader = document.querySelector(".advice__header");
let adviceParagraph = document.querySelector(".advice__paragraph");
const adviceButton = document.querySelector(".advice__button");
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
  element.textContent = "“";
  let index = 0;

  const interval = setInterval(() => {
    element.textContent += text[index];
    index++;

    if (index === text.length) {
      element.textContent += "”";
      clearInterval(interval);
    }
  }, speed);
}

function setAdvice(result) {
  adviceHeader.innerText = `Advice #${result.id}`;
  typeText(adviceParagraph, result.advice);
}

adviceRequest(url);
adviceButton.addEventListener("click", () => adviceRequest(url));
