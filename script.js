const display = document.getElementById("display");

const buttons = document.querySelectorAll(".btn");
const clearBtn = document.querySelector(".clear");
const equalBtn = document.querySelector(".equal");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    display.value += button.textContent;
  });
});

clearBtn.addEventListener("click", () => {
  display.value = "";
});
equalBtn.addEventListener("click", () => {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
});