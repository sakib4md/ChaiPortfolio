import { writeFile } from 'node:fs/promises'
import QRCode from 'qrcode'

const defaultUrl = 'https://chaitimerourkela.netlify.app/'
const url = process.argv[2] || defaultUrl

try {
  const parsedUrl = new URL(url)
  if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
    throw new Error('URL must use http or https.')
  }
} catch (error) {
  throw new Error(`Invalid website URL: ${url}`, { cause: error })
}

const svg = await QRCode.toString(url, {
  type: 'svg',
  errorCorrectionLevel: 'H',
  margin: 2,
  width: 320,
  color: {
    dark: '#30251d',
    light: '#f0e7da',
  },
})

await writeFile(new URL('../public/jafrani-chai-qr.svg', import.meta.url), svg, 'utf8')
console.log(`Generated public/jafrani-chai-qr.svg for ${url}`)
