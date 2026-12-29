// PHP's default characters (" \n\r\t\v\0") plus the Unicode spaces that JavaScript's \s matches.
const DEFAULT_CHARACTERS = [
  ' ', '\n', '\r', '\t', '\v', '\0', '\f',
  '\u00a0', '\u1680', '\u2000', '\u2001', '\u2002', '\u2003', '\u2004', '\u2005', '\u2006',
  '\u2007', '\u2008', '\u2009', '\u200a', '\u200b', '\u2028', '\u2029', '\u202f', '\u205f',
  '\u3000', '\ufeff',
];

/**
 * Turns a PHP-style character list into a set. A range such as `a..z` adds every character
 * from `a` to `z`, as in PHP; every other character, including `-`, `^`, `]` and `\`, is taken literally.
 * @param charList The characters to strip, or nothing for the default whitespace.
 * @returns The characters to strip.
 */
function toCharacterSet(charList?: string): Set<string> {
  if (charList === null || charList === undefined || charList === '') {
    return new Set(DEFAULT_CHARACTERS);
  }

  const chars = Array.from(String(charList));
  const set = new Set<string>();

  for (let i = 0; i < chars.length; i += 1) {
    const start = chars[i];
    const isRange = chars[i + 1] === '.' && chars[i + 2] === '.' && i + 3 < chars.length;
    const end = isRange ? chars[i + 3] : '';

    if (isRange && (start.codePointAt(0) as number) <= (end.codePointAt(0) as number)) {
      for (let code = start.codePointAt(0) as number; code <= (end.codePointAt(0) as number); code += 1) {
        set.add(String.fromCodePoint(code));
      }
      i += 3;
    } else {
      set.add(start);
    }
  }

  return set;
}

/**
 * Turns the value into text: `null` and `undefined` become an empty string.
 * @param str The value to trim.
 * @returns The value as text.
 */
function toText(str: unknown): string {
  return str === null || str === undefined ? '' : String(str);
}

/**
 * Strips the characters from the start and/or end of the text.
 * @param str The text.
 * @param charList The characters to strip.
 * @param fromStart Whether to strip from the start.
 * @param fromEnd Whether to strip from the end.
 * @returns The trimmed text.
 */
function strip(str: string, charList: string | undefined, fromStart: boolean, fromEnd: boolean): string {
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

export default class TrimPhp {
  /**
   * Strip whitespace (or other characters) from the beginning of a string.
   * @param str The string that will be trimmed.
   * @param charList Optionally, the stripped characters can also be specified
   *                 using the charList parameter. Simply list all characters
   *                 that you want to be stripped. With `..` you can specify a
   *                 range of characters, for example `a..z`.
   * @returns Returns the modified string.
   */
  lTrim(str: string, charList?: string): string {
    return strip(str, charList, true, false);
  }

  /**
   * Strip whitespace (or other characters) from the end of a string.
   * @param str The string that will be trimmed.
   * @param charList Optionally, the stripped characters can also be specified
   *                 using the charList parameter. Simply list all characters
   *                 that you want to be stripped. With `..` you can specify a
   *                 range of characters, for example `a..z`.
   * @returns Returns the modified string.
   */
  rTrim(str: string, charList?: string): string {
    return strip(str, charList, false, true);
  }

  /**
   * Strip whitespace (or other characters) from the beginning and end of a string.
   * @param str The string that will be trimmed.
   * @param charList Optionally, the stripped characters can also be specified
   *                 using the charList parameter. Simply list all characters
   *                 that you want to be stripped. With `..` you can specify a
   *                 range of characters, for example `a..z`.
   * @returns Returns the modified string.
   */
  trim(str: string, charList?: string): string {
    return strip(str, charList, true, true);
  }
}
