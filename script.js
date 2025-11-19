const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const themeSwitch = document.getElementById("theme-switch");
const body = document.body;

let currentInput = "";

// ===== Button Click Logic =====
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    if (value === "AC") {
      currentInput = "";
      display.value = "";
    } else if (value === "DEL") {
      currentInput = currentInput.slice(0, -1);
      display.value = currentInput;
    } else if (value === "=") {
      try {
        const result = eval(currentInput.replace("%", "/100"));
        display.value = result;
        currentInput = result.toString();
      } catch {
        display.value = "Error";
        currentInput = "";
      }
    } else {
      currentInput += value;
      display.value = currentInput;
    }
  });
});

// ===== Keyboard Input =====
document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (/[0-9+\-*/.%]/.test(key)) {
    currentInput += key;
    display.value = currentInput;
  } else if (key === "Enter") {
    try {
      const result = eval(currentInput.replace("%", "/100"));
      display.value = result;
      currentInput = result.toString();
    } catch {
      display.value = "Error";
      currentInput = "";
    }
  } else if (key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
  } else if (key.toLowerCase() === "c") {
    currentInput = "";
    display.value = "";
  }
});

// ===== Theme Toggle =====
themeSwitch.addEventListener("change", () => {
  body.classList.toggle("light");
});
