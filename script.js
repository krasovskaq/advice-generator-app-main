const url = "https://api.adviceslip.com/advice";
let adviceHeader = document.querySelector(".advice__header");
let adviceParagraph = document.querySelector(".advice__paragraph");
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

function setAdvice(result) {
  adviceHeader.innerText = `Advice ${result.id}`;
  adviceParagraph.innerText = result.advice;
}

adviceRequest(url);
