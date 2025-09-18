let input = document.querySelector("#answers");
let buttons = document.querySelectorAll(".key");

buttons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    let value = e.target.innerText;

    if (value === "EC") {
      input.innerText = ""; // clear
    } else if (value === "=") {
      try {
        input.innerText = eval(input.innerText); // calculate
      } catch {
        input.innerText = "Error";
      }
    } else {
      input.innerText += value; // append
    }
  });
});
