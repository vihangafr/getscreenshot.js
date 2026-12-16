export interface ScreenshotOptions {
  /** Viewport width in px (screenshotV1 only). Default 1280. */
  width?: number
  /** Crop height in px (screenshotV1 only, ignored with fullPage). */
  height?: number
  /** Capture the whole page (screenshotV1 and screenshotV3). */
  fullPage?: boolean
  /** Request timeout in ms. Default 60000. */
  timeout?: number
}

export class ScreenshotError extends Error {
  cause?: unknown
}

export function screenshotV1(url: string, options?: ScreenshotOptions): Promise<Buffer>
export function screenshotV2(url: string, options?: Pick<ScreenshotOptions, 'timeout'>): Promise<Buffer>
export function screenshotV3(url: string, options?: Pick<ScreenshotOptions, 'fullPage' | 'timeout'>): Promise<string>
