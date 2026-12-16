'use strict'

const V2_ENDPOINT =
  'https://2s9e3bif52.execute-api.eu-central-1.amazonaws.com/production/screenshot'
const THUM_ENDPOINT = 'https://image.thum.io/get'
const MICROLINK_ENDPOINT = 'https://api.microlink.io/'
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47])

class ScreenshotError extends Error {
  constructor(message, cause) {
    super(message)
    this.name = 'ScreenshotError'
    if (cause) this.cause = cause
  }
}

function normalizeUrl(input) {
  if (typeof input !== 'string' || !input.trim()) {
    throw new ScreenshotError('A website url is required')
  }
  let value = input.trim()
  if (!/^https?:\/\//i.test(value)) value = 'https://' + value
  try {
    return new URL(value).href
  } catch (err) {
    throw new ScreenshotError('Invalid url: ' + input, err)
  }
}

async function request(url, options = {}) {
  const timeout = options.timeout || 60000
  let res
  try {
    res = await fetch(url, { signal: AbortSignal.timeout(timeout) })
  } catch (err) {
    throw new ScreenshotError('Request failed: ' + err.message, err)
  }
  if (!res.ok) throw new ScreenshotError('Service returned HTTP ' + res.status)
  return res
}

async function requestImage(url, options) {
  const res = await request(url, options)
  const buffer = Buffer.from(await res.arrayBuffer())
  const looksLikeImage = (res.headers.get('content-type') || '').startsWith('image/')
  if (!looksLikeImage || buffer.length < 100) {
    throw new ScreenshotError('Service did not return an image')
  }
  return buffer
}

function thumUrl(url, options = {}) {
  const parts = []
  if (options.fullPage) parts.push('fullpage')
  parts.push('width/' + (options.width || 1280))
  if (options.height && !options.fullPage) parts.push('crop/' + options.height)
  return `${THUM_ENDPOINT}/${parts.join('/')}/${url}`
}

/**
 * Screenshot as a Buffer (PNG).
 * @param {string} url
 * @param {{ width?: number, height?: number, fullPage?: boolean, timeout?: number }} [options]
 */
async function screenshotV1(url, options = {}) {
  return requestImage(thumUrl(normalizeUrl(url), options), options)
}

/**
 * Screenshot as a Buffer (PNG), taken by a headless browser service.
 * @param {string} url
 * @param {{ timeout?: number }} [options]
 */
async function screenshotV2(url, options = {}) {
  const target = normalizeUrl(url)
  const buffer = await requestImage(`${V2_ENDPOINT}?url=${target}`, options)
  if (!buffer.subarray(0, 4).equals(PNG_SIGNATURE)) {
    throw new ScreenshotError('Service did not return a PNG image')
  }
  return buffer
}

/**
 * Screenshot as a link (string) to a hosted image.
 * @param {string} url
 * @param {{ fullPage?: boolean, timeout?: number }} [options]
 */
async function screenshotV3(url, options = {}) {
  const target = normalizeUrl(url)
  const query = new URLSearchParams({
    url: target,
    screenshot: 'true',
    meta: 'false',
    fullPage: options.fullPage ? 'true' : 'false'
  })
  const res = await request(MICROLINK_ENDPOINT + '?' + query, options)
  const json = await res.json().catch(() => null)
  const link = json && json.data && json.data.screenshot && json.data.screenshot.url
  if (!link) throw new ScreenshotError('Service did not return a screenshot link')
  return link
}

module.exports = { screenshotV1, screenshotV2, screenshotV3, ScreenshotError }
