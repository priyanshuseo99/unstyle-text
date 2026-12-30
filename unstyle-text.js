/*! unstyle-text 1.0.0, MIT licence */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.unstyleText = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Look-alike letters that Unicode normalisation leaves alone.
  var MAP = {};
  function add(from, to) {
    var a = Array.from(from), b = Array.from(to);
    a.forEach(function (ch, i) { MAP[ch] = b[i]; });
  }
  add('ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘʀꜱᴛᴜᴠᴡʏᴢ', 'abcdefghijklmnoprstuvwyz');
  for (var i = 0; i < 26; i++) {
    var letter = String.fromCharCode(65 + i);
    MAP[String.fromCodePoint(0x1f150 + i)] = letter; // negative circled
    MAP[String.fromCodePoint(0x1f170 + i)] = letter; // negative squared
  }

  // Lines drawn through or under a letter, and invisible joiners used as decoration.
  var LINES = /[\u0332\u0333\u0334-\u0338\u033f\u0305]/gu;
  // Three or more marks stacked on one Latin letter is "glitch" text, not spelling.
  var STACK = /([A-Za-z])[\u0300-\u036f]{3,}/gu;

  function unstyle(text) {
    var s = String(text).normalize('NFKD').replace(STACK, '$1').replace(LINES, '').normalize('NFKC');
    return Array.from(s, function (ch) {
      return Object.prototype.hasOwnProperty.call(MAP, ch) ? MAP[ch] : ch;
    }).join('');
  }

  function isStyled(text) {
    return unstyle(text) !== String(text).normalize('NFC');
  }

  // Lower case and single spaces, for search and duplicate checks.
  function searchKey(text) {
    return unstyle(text).toLowerCase().replace(/\s+/g, ' ').trim();
  }

  return { unstyle: unstyle, isStyled: isStyled, searchKey: searchKey };
});
