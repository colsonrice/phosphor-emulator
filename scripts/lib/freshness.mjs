// Conservative subset of the app's version ordering. Unusual tags need review.
export function advances(from, to) {
  const parts = (s) => /^v?\d+(\.\d+)*$/i.test(s)
    ? String(s).replace(/^v/i, "").split(".").map(BigInt) : null;
  const a = parts(from), b = parts(to);
  if (!a || !b) return false;
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const old = a[i] ?? 0n, next = b[i] ?? 0n;
    if (old !== next) return next > old;
  }
  return false;
}

export async function retryRead(read, sleep = ms => new Promise(resolve => setTimeout(resolve, ms))) {
  for (let attempt = 0; ; attempt++) {
    try { return await read(); }
    catch (error) {
      if (attempt >= 2 || /HTTP 4(?!08|29)/.test(String(error))) throw error;
      await sleep(1000 * 2 ** attempt);
    }
  }
}
