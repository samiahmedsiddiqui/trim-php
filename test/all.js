'use strict';

const assert = require('node:assert');
const { describe, it } = require('node:test');
const TrimPhp = require('../index').default;

const trimPhp = new TrimPhp();
const str = '\n    Hello World!     \n';

describe('Test trim-php', () => {
  it('Strips whitespace from the start, the end or both', () => {
    assert.strictEqual(trimPhp.lTrim(str), 'Hello World!     \n');
    assert.strictEqual(trimPhp.rTrim(str), '\n    Hello World!');
    assert.strictEqual(trimPhp.trim(str), 'Hello World!');
  });

  it('Strips the same default characters as PHP, including NUL and vertical tab', () => {
    assert.strictEqual(trimPhp.trim('\0\v\t abc \t\v\0'), 'abc');
    assert.strictEqual(trimPhp.lTrim('\u00a0\u3000abc'), 'abc');
    assert.strictEqual(trimPhp.rTrim('abc\ufeff\u202f'), 'abc');
  });

  it('Strips the listed characters', () => {
    assert.strictEqual(trimPhp.lTrim('xxabcxx', 'x'), 'abcxx');
    assert.strictEqual(trimPhp.rTrim('xxabcxx', 'x'), 'xxabc');
    assert.strictEqual(trimPhp.trim('xxabcxx', 'x'), 'abc');
  });

  it('Takes characters that are special in regular expressions literally', () => {
    assert.strictEqual(trimPhp.lTrim('^^abc', '^'), 'abc');
    assert.strictEqual(trimPhp.lTrim(']]abc', ']'), 'abc');
    assert.strictEqual(trimPhp.rTrim('abc]]', ']'), 'abc');
    assert.strictEqual(trimPhp.lTrim('\\\\abc', '\\'), 'abc');
    assert.strictEqual(trimPhp.rTrim('abc\\\\', '\\'), 'abc');
    assert.strictEqual(trimPhp.trim('abc...', '.'), 'abc');
    assert.strictEqual(trimPhp.trim('**abc$$', '*$'), 'abc');
  });

  it('Takes "-" literally, as PHP does', () => {
    assert.strictEqual(trimPhp.lTrim('--abc-', '-'), 'abc-');
    assert.strictEqual(trimPhp.lTrim('a-zabc', 'a-z'), 'bc');
  });

  it('Supports PHP ranges such as 0..9', () => {
    assert.strictEqual(trimPhp.trim('123abc456', '0..9'), 'abc');
    assert.strictEqual(trimPhp.trim('ABCdefGHI', 'A..Z'), 'def');
    assert.strictEqual(trimPhp.trim('..abc..', '..'), 'abc');
  });

  it('Handles emoji in the text and the character list', () => {
    assert.strictEqual(trimPhp.trim('\u{1F600}abc\u{1F600}', '\u{1F600}'), 'abc');
  });

  it('Returns an empty string for empty, whitespace-only, null or undefined text', () => {
    assert.strictEqual(trimPhp.trim(''), '');
    assert.strictEqual(trimPhp.trim('   '), '');
    assert.strictEqual(trimPhp.trim(null), '');
    assert.strictEqual(trimPhp.lTrim(undefined), '');
  });

  it('Converts numbers to text', () => {
    assert.strictEqual(trimPhp.trim(123), '123');
  });
});
