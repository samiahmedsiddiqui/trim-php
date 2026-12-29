# trim-php changelog

## 2.1.0 - Dec 29, 2026

### Fix

- `lTrim` with `^` in `charList` no longer removes the whole string, and `]` is now stripped.
- `-` in `charList` is taken literally instead of as a regular-expression range, as in PHP.
- A backslash in `charList` no longer throws an error in `lTrim` and `rTrim`.
- The default characters now match PHP, including NUL (`\0`) and vertical tab, and are the same for all three methods.
- `null` and `undefined` return an empty string instead of the text "null" or "undefined".

### Enhancement

- `charList` supports PHP ranges such as `a..z` and `0..9`.
- Emoji and other characters outside the Basic Multilingual Plane work in the text and in `charList`.

### Maintenance

- Updated the development tools (ESLint 10, TypeScript 5.9, tsd 0.33), added tests on Node.js's built-in test runner and removed the old Travis CI and AppVeyor setup.
- Package details now point to TrunkCode.
- Requires Node.js 18 or newer.

## 2.0.0 - Mar 31, 2021

- Migrated from `JS` to `TS`.
