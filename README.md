# getscreenshot.js

Take a screenshot of any website from Node.js. No API key, no browser to install, no dependencies.

[![npm](https://img.shields.io/npm/v/getscreenshot.js.svg)](https://www.npmjs.com/package/getscreenshot.js)
[![license](https://img.shields.io/badge/license-ISC-blue.svg)](LICENSE)

## Install

```sh
npm i getscreenshot.js
```

Requires Node.js 18 or newer.

## Quick start

```js
const fs = require('fs')
const { screenshotV1, screenshotV2, screenshotV3 } = require('getscreenshot.js')

async function main() {
  // Buffer (PNG)
  const v1 = await screenshotV1('https://github.com/')
  fs.writeFileSync('v1.png', v1)

  // Buffer (PNG)
  const v2 = await screenshotV2('https://github.com/')
  fs.writeFileSync('v2.png', v2)

  // Link to a hosted image
  const link = await screenshotV3('https://github.com/')
  console.log(link)
}

main()
```

## API

| Function | Returns | Options |
| --- | --- | --- |
| `screenshotV1(url, options?)` | `Promise<Buffer>` (PNG) | `width`, `height`, `fullPage`, `timeout` |
| `screenshotV2(url, options?)` | `Promise<Buffer>` (PNG) | `timeout` |
| `screenshotV3(url, options?)` | `Promise<string>` (image link) | `fullPage`, `timeout` |

Options:

- `width`: viewport width in px. Default `1280`. V1 only.
- `height`: crop height in px. V1 only, ignored with `fullPage`.
- `fullPage`: capture the whole page instead of the visible area. V1 and V3.
- `timeout`: request timeout in ms. Default `60000`.

A url without `http://` or `https://` gets `https://` added.

### Errors

Every function rejects with a `ScreenshotError` for an invalid url, a network failure, a timeout, or when the service returns no image.

```js
const { screenshotV1, ScreenshotError } = require('getscreenshot.js')

try {
  await screenshotV1('https://example.com')
} catch (err) {
  if (err instanceof ScreenshotError) console.error(err.message)
}
```

## Notes

The screenshots are taken by free third-party services (thum.io, Microlink and a hosted headless browser), so availability and rate limits depend on them. If one version fails, try another.

## Contact and donations

- WhatsApp: [+94 76 289 8541](https://wa.me/94762898541) (donations or anything else)
- Website: [vihangayt.com](https://vihangayt.com)
- Email: [contact.vihangax@gmail.com](mailto:contact.vihangax@gmail.com)

## License

ISC
