// Base62 encode/decode for shortcode generation.
//
// We map a monotonically-increasing integer ID (from Redis INCR) into a
// compact, URL-safe alphanumeric string. Base62 gives ~5.95 bits per char,
// so a 7-char code covers ~3.5 trillion IDs — plenty of headroom while
// keeping URLs short.
//
// Alphabet ordering is intentional: 0-9, A-Z, a-z. It matches the
// conventional Base62 ordering and is stable across encode/decode.

const ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const BASE = 62n;

// Reverse lookup table for O(1) decode: char -> numeric value.
const CHAR_TO_VALUE = Object.freeze(
  Object.fromEntries(
    ALPHABET.split("").map((char, index) => [char, BigInt(index)])
  )
);

/**
 * Encode a non-negative integer into a Base62 string.
 *
 * Accepts `number` or `bigint`. We use BigInt internally so IDs that exceed
 * `Number.MAX_SAFE_INTEGER` (2^53 - 1) still encode correctly — important if
 * the Redis counter ever runs hot for long enough.
 *
 * @param {number | bigint} id
 * @returns {string}
 */
export function encode(id) {
  let n = typeof id === "bigint" ? id : BigInt(id);

  if (n < 0n) {
    throw new RangeError("base62 encode: id must be non-negative");
  }

  // Special case: 0 must produce "0", not the empty string.
  if (n === 0n) return ALPHABET[0];

  let out = "";
  while (n > 0n) {
    const remainder = n % BASE;
    out = ALPHABET[Number(remainder)] + out;
    n = n / BASE;
  }
  return out;
}

/**
 * Decode a Base62 string back into a BigInt.
 *
 * Returns BigInt because callers that round-trip large IDs need the full
 * range. Cast to Number at the call site if you know the ID is small.
 *
 * @param {string} code
 * @returns {bigint}
 */
export function decode(code) {
  if (typeof code !== "string" || code.length === 0) {
    throw new TypeError("base62 decode: code must be a non-empty string");
  }

  let n = 0n;
  for (const char of code) {
    const value = CHAR_TO_VALUE[char];
    if (value === undefined) {
      throw new RangeError(`base62 decode: invalid character "${char}"`);
    }
    n = n * BASE + value;
  }
  return n;
}
