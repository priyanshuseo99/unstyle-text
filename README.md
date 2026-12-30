# unstyle-text

People write names like 𝓡𝓲𝔂𝓪, ʀɪʏᴀ or 🆁🅸🆈🅰. A search for "riya" finds none of them. This small library turns such text back into plain letters. One file, no dependencies, browser and Node.

[Live demo](https://priyanshuseo99.github.io/unstyle-text/)

```js
const { unstyle, isStyled, searchKey } = require('./unstyle-text.js');

unstyle('𝓡𝓲𝔂𝓪');             // Riya
unstyle('s̶a̶l̶e̶');             // sale
isStyled('नमस्ते');            // false
searchKey(' 𝗥𝗶𝘆𝗮  Sʜᴀʀᴍᴀ ');   // riya sharma
```

In a page: `<script src="unstyle-text.js"></script>`, then `unstyleText.unstyle()`.

## Why not just `normalize('NFKC')`?

NFKC handles bold, italic, script, fraktur, circled and full-width letters. It does not touch:

| Text | NFKC | unstyle-text |
|---|---|---|
| ʀɪʏᴀ (small capitals) | ʀɪʏᴀ | riya |
| 🆁🅸🆈🅰 (black squares) | 🆁🅸🆈🅰 | RIYA |
| 🅡🅘🅨🅐 (black circles) | 🅡🅘🅨🅐 | RIYA |
| s̶a̶l̶e̶ (strikethrough) | s̶a̶l̶e̶ | sale |
| glitch text | unchanged | plain letters |

## What it leaves alone

Accents (café, Việt), Hindi, Bengali, Tamil, Korean, Cyrillic, Arabic and emoji. The tests cover most of these.

## Limits

- Upside-down text is not turned back.
- Look-alikes from other alphabets, such as Cyrillic а for a, stay. Use the Unicode confusables data for spoofing checks.
- NFKC also changes ½ to 1⁄2 and ™ to TM. Keep the original text and store the result beside it.

## Test

`node test.js`

## About

I run [Aesthetics Font](https://aestheticsfont.in/), a free site that makes this kind of text, so here is the way back. Written with AI help and checked with the tests above. MIT licence.
