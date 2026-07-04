export function divide(a, b, allowDivideByZero = false) {
  if (!allowDivideByZero && b === 0) {
    throw new Error("");
  }

  return a / b;
}
