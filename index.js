// let display = document.getElementById("display");

// function append(value){
//     if(display.innerText === "0"){
//         display.innerText = value;
//     }else{
//         display.innerText += value;
//     }
// }

// function clearDisplay(){
//     display.innerText = "0";
// }

// function calculate(){
//     try{
//         display.innerText = eval(display.innerText);
//     }
//     catch{
//         display.innerText = "Error";
//     }
// }
const calculatorButtons = [
    "C",
    "%",
    "/",
    "*",

    "7",
    "8",
    "9",
    "-",

    "4",
    "5",
    "6",
    "+",

    "1",
    "2",
    "3",
    "=",

    "0",
    ".",
    "x",
];

const buttonContainer = document.getElementById("buttons");
const display = document.getElementById("display");

/*
    Render Buttons Using map()
*/

buttonContainer.innerHTML = calculatorButtons
    .map((btn) => {

        let className = "btn";

        if (!isNaN(btn) || btn === ".") {
            className += " number";
        }

        if (["+", "-", "*", "/", "%"].includes(btn)) {
            className += " operator";
        }

        if (btn === "=") {
            className += " equal";
        }

        if (btn === "C") {
            className += " clear";
        }

        if (btn === "0") {
            className += " zero";
        }

         if (btn === "x") {
            className += " cancel1";
        }

        return `
            <button class="${className}" data-value="${btn}">
                ${btn}
            </button>
        `;
    })
    .join("");

let expression = "";
display.value = "0";

buttonContainer.addEventListener("click", (e) => {

    if (!e.target.matches("button")) return;

    const value = e.target.dataset.value;

    if (value === "C") {
        expression = "";
        display.value = "0";
        return;
    }
  if (value === "x") {

    if (expression === "") {
        display.value = "0";
        return;
    }

    expression = expression.slice(0, -1);

    display.value = expression || "0";
    return;
}

    if (value === "=") {

        try {
            expression = eval(expression).toString();
            display.value = expression;
        }
        catch {
            display.value = "Error";
            expression = "";
        }

        return;
    }

  if (expression === "") {
    expression = value;
} else {
    expression += value;
}

display.value = expression;
});