const test = require("node:test");
const assert = require("node:assert/strict");
require("../js/demo-auth.js");

const demoAuth = globalThis.MClassDemoAuth;

test("demo credentials verify the password and reject a different password", async () => {
  const credential = await demoAuth.createVerifier("tailored-demo-password");
  assert.equal(credential.algorithm, "PBKDF2-SHA256");
  assert.equal(await demoAuth.verify("tailored-demo-password", credential), true);
  assert.equal(await demoAuth.verify("not-the-password", credential), false);
});

test("each demo account receives an independent random salt", async () => {
  const first = await demoAuth.createVerifier("tailored-demo-password");
  const second = await demoAuth.createVerifier("tailored-demo-password");
  assert.notEqual(first.salt, second.salt);
  assert.notEqual(first.verifier, second.verifier);
  assert.equal(await demoAuth.verify("tailored-demo-password", first), true);
  assert.equal(await demoAuth.verify("tailored-demo-password", second), true);
});

test("malformed and unsupported credential records are rejected", async () => {
  assert.equal(await demoAuth.verify("anything", null), false);
  assert.equal(await demoAuth.verify("anything", { salt: "salt", verifier: "hash", algorithm: "plain" }), false);
});
