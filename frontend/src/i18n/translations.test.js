import { test } from "node:test";
import assert from "node:assert/strict";
import { dictionaries } from "./dictionaries.js";

function keys(obj, prefix = "") {
  return Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === "object" && !Array.isArray(v) ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`],
  );
}

const reference = keys(dictionaries.en).sort();

for (const [lang, dict] of Object.entries(dictionaries)) {
  test(`"${lang}" has exactly the same keys as "en"`, () => {
    const own = keys(dict).sort();
    assert.deepEqual(
      own.filter((k) => !reference.includes(k)),
      [],
      "extra keys",
    );
    assert.deepEqual(
      reference.filter((k) => !own.includes(k)),
      [],
      "missing keys",
    );
  });

  test(`"${lang}" has no empty strings (except intentionally empty ones)`, () => {
    const allowedEmpty = new Set(["legal.germanNotice"]);
    for (const key of keys(dict)) {
      const value = key.split(".").reduce((n, p) => n[p], dict);
      if (typeof value === "string" && !allowedEmpty.has(key)) {
        assert.ok(value.trim().length > 0, `${lang}: ${key} is empty`);
      }
    }
  });
}
