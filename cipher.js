function fibonacci(k1, k2, len) {
  const f = [k1, k2];
  for (let i = 2; i < len; i++) {
    f.push(f[i - 1] + f[i - 2]);
  }
  return f;
}

function encrypt(text, k1, k2) {
  const fib = fibonacci(k1, k2, text.length);
  return [...text].map((c, i) => c.charCodeAt(0) + fib[i]).join("-");
}

module.exports = { encrypt };
