const assert = require('assert')
const { screenshotV1, screenshotV2, screenshotV3, ScreenshotError } = require('./index.js')

const PNG = '89504e47'

;(async () => {
  const url = 'https://example.com/'

  const v1 = await screenshotV1(url)
  assert(Buffer.isBuffer(v1) && v1.subarray(0, 4).toString('hex') === PNG, 'V1 should return a PNG buffer')

  const v2 = await screenshotV2(url)
  assert(Buffer.isBuffer(v2) && v2.subarray(0, 4).toString('hex') === PNG, 'V2 should return a PNG buffer')

  const v3 = await screenshotV3(url)
  assert(/^https:\/\//.test(v3), 'V3 should return an https link')

  await assert.rejects(() => screenshotV1(''), ScreenshotError)
  console.log('all screenshot tests passed')
})().catch((err) => {
  console.error(err)
  process.exit(1)
})
