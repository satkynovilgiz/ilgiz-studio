/** Works out "12 * (3 + 4)". Returns null for anything that isn't a sum. */
export function calculate(input: string): number | null {
  const text = input.replaceAll("×", "*").replaceAll("÷", "/").replaceAll(",", "");
  if (!/^[\d\s.+\-*/()]+$/.test(text) || !/\d\s*[+\-*/]/.test(text)) return null;
  const tokens = text.match(/\d*\.?\d+|[+\-*/()]/g) ?? [];
  let at = 0;

  const value = (): number => {
    const token = tokens[at++];
    if (token === "-") return -value();
    if (token === "(") {
      const inner = sum();
      return tokens[at++] === ")" ? inner : NaN;
    }
    return token === undefined ? NaN : Number(token);
  };
  const product = (): number => {
    let left = value();
    while (tokens[at] === "*" || tokens[at] === "/") left = tokens[at++] === "*" ? left * value() : left / value();
    return left;
  };
  const sum = (): number => {
    let left = product();
    while (tokens[at] === "+" || tokens[at] === "-") left = tokens[at++] === "+" ? left + product() : left - product();
    return left;
  };

  const result = sum();
  // Rounded so 0.1 + 0.2 reads as 0.3.
  return at === tokens.length && Number.isFinite(result) ? Number(result.toPrecision(12)) : null;
}
