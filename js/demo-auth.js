/* Device-local demo credentials. This is not a substitute for server authentication. */
(() => {
  const encoder = new TextEncoder();
  const iterations = 120000;

  function toHex(bytes) {
    return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
  }

  function constantTimeEqual(left, right) {
    if (typeof left !== "string" || typeof right !== "string" || left.length !== right.length) return false;
    let difference = 0;
    for (let index = 0; index < left.length; index += 1) difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
    return difference === 0;
  }

  async function derive(password, salt) {
    const subtle = globalThis.crypto && globalThis.crypto.subtle;
    if (!subtle) throw new Error("secure_demo_storage_unavailable");
    const key = await subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await subtle.deriveBits({ name: "PBKDF2", salt: encoder.encode(salt), iterations, hash: "SHA-256" }, key, 256);
    return toHex(new Uint8Array(bits));
  }

  async function createVerifier(password) {
    if (!globalThis.crypto || !globalThis.crypto.getRandomValues) throw new Error("secure_demo_storage_unavailable");
    const salt = toHex(globalThis.crypto.getRandomValues(new Uint8Array(16)));
    return { salt, verifier: await derive(password, salt), algorithm: "PBKDF2-SHA256", iterations };
  }

  async function verify(password, credential) {
    if (!credential || credential.algorithm !== "PBKDF2-SHA256" || !credential.salt || !credential.verifier) return false;
    return constantTimeEqual(await derive(password, credential.salt), credential.verifier);
  }

  globalThis.MClassDemoAuth = Object.freeze({ createVerifier, verify, iterations });
})();
