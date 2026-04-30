import assert from "assert";
import { encode, decode } from "./base62.js";

// --- Test round-trip encode/decode ---
console.log("Testing Base62 round-trip...");

const testCases = [
  0n,
  1n,
  61n,
  62n,
  63n,
  1000n,
  1000000000n, // ID_COUNTER_START
  916132832n, // 62^5 - 1 (5-char max)
  916132833n, // 62^5 (6-char min)
  BigInt(Number.MAX_SAFE_INTEGER),
];

for (const id of testCases) {
  const code = encode(id);
  const decoded = decode(code);
  assert.strictEqual(decoded, id, `Round-trip failed for ${id}: got ${decoded}`);
  console.log(`  ✓ ${id} → "${code}" → ${decoded}`);
}

// --- Test error cases ---
console.log("\nTesting error cases...");

try {
  encode(-1n);
  throw new Error("Should have thrown for negative ID");
} catch (e) {
  assert(e.message.includes("non-negative"), "Correct error for negative");
  console.log("  ✓ Rejects negative IDs");
}

try {
  decode("!");
  throw new Error("Should have thrown for invalid character");
} catch (e) {
  assert(e.message.includes("invalid character"), "Correct error for bad char");
  console.log("  ✓ Rejects invalid characters");
}

try {
  decode("");
  throw new Error("Should have thrown for empty string");
} catch (e) {
  assert(e.message.includes("non-empty"), "Correct error for empty");
  console.log("  ✓ Rejects empty strings");
}

console.log("\n✓ All Base62 tests passed!");
