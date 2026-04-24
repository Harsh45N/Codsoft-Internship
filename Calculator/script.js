let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

let input = "";

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    let value = btn.innerText;

    if (value === "C") {
      input = "";
      display.value = "";
    } 
    else if (value === "=") {
      try {
        input = eval(input);
        display.value = input;
      } catch {
        display.value = "Error";
        input = "";
      }
    } 
    else {
      input += value;
      display.value = input;
    }
  });
});