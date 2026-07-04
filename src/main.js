import { add } from "./add.js";
import { divide } from "./divide.js";
import { multiply } from "./multiply.js";
import { subtract } from "./subtract.js";

const operations = { add, subtract, multiply, divide };

const inputA = document.querySelector("#a");
const inputB = document.querySelector("#b");
const result = document.querySelector("#result");

for (const name of Object.keys(operations)) {
  document.querySelector(`#${name}`).addEventListener("click", () => {
    const a = Number(inputA.value);
    const b = Number(inputB.value);
    result.textContent = operations[name](a, b);
  });
}
