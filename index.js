"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const DEFAULT_CHARACTERS = [
    ' ', '\n', '\r', '\t', '\v', '\0', '\f',
    '\u00a0', '\u1680', '\u2000', '\u2001', '\u2002', '\u2003', '\u2004', '\u2005', '\u2006',
    '\u2007', '\u2008', '\u2009', '\u200a', '\u200b', '\u2028', '\u2029', '\u202f', '\u205f',
    '\u3000', '\ufeff',
];
function toCharacterSet(charList) {
    if (charList === null || charList === undefined || charList === '') {
        return new Set(DEFAULT_CHARACTERS);
    }
    const chars = Array.from(String(charList));
    const set = new Set();
    for (let i = 0; i < chars.length; i += 1) {
        const start = chars[i];
        const isRange = chars[i + 1] === '.' && chars[i + 2] === '.' && i + 3 < chars.length;
        const end = isRange ? chars[i + 3] : '';
        if (isRange && start.codePointAt(0) <= end.codePointAt(0)) {
            for (let code = start.codePointAt(0); code <= end.codePointAt(0); code += 1) {
                set.add(String.fromCodePoint(code));
            }
            i += 3;
        }
        else {
            set.add(start);
        }
    }
    return set;
}
function toText(str) {
    return str === null || str === undefined ? '' : String(str);
}
function strip(str, charList, fromStart, fromEnd) {
    const set = toCharacterSet(charList);
    const chars = Array.from(toText(str));
    let start = 0;
    let end = chars.length;
    if (fromStart) {
        while (start < end && set.has(chars[start])) {
            start += 1;
        }
    }
    if (fromEnd) {
        while (end > start && set.has(chars[end - 1])) {
            end -= 1;
        }
    }
    return chars.slice(start, end).join('');
}
class TrimPhp {
    lTrim(str, charList) {
        return strip(str, charList, true, false);
    }
    rTrim(str, charList) {
        return strip(str, charList, false, true);
    }
    trim(str, charList) {
        return strip(str, charList, true, true);
    }
}
exports.default = TrimPhp;
