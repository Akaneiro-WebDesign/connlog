import test from "node:test";
import assert from "node:assert/strict";
import { getSafeHttpUrl } from "../src/lib/getSafeHttpUrl.ts";

test("HTTPSのURLを許可する", () => {
    assert.equal(
        getSafeHttpUrl("https://example.com/"),
        "https://example.com/",
    );
});

test("HTTPのURLを許可する", () => {
    assert.equal(
        getSafeHttpUrl("http://example.com/"),
        "http://example.com/",
    );
});

test("URLの前後の空白を除去する", () => {
    assert.equal(
        getSafeHttpUrl("  https://example.com/  "),
        "https://example.com/",
    );
});

test("javascriptスキームを拒否する", () => {
    assert.equal(getSafeHttpUrl("javascript:alert(1)"), null);
});

test("dataスキームを拒否する", () => {
    assert.equal(getSafeHttpUrl("data:text/plain,hello"), null);
});

test("不正なURLを拒否する", () => {
    assert.equal(getSafeHttpUrl("not-a-url"), null);
});

test("空の入力値を拒否する", () => {
    assert.equal(getSafeHttpUrl(""), null);
    assert.equal(getSafeHttpUrl("   "), null);
    assert.equal(getSafeHttpUrl(null), null);
    assert.equal(getSafeHttpUrl(undefined), null);
});
