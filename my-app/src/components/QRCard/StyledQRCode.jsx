import { useEffect, useRef } from 'react'
import QRCodeStyling from 'qr-code-styling'

export default function StyledQRCode({
  value,
  size = 200,
  bgColor = '#ffffff',
  fgColor = '#000000',
  margin = 2,
  logoUrl,
  qrDots = 'square'
}) {
  const ref = useRef(null)
  const qrCode = useRef(null)

  useEffect(() => {
    // Map our UI state to qr-code-styling types
    let dotType = 'square'
    if (qrDots === 'circle') dotType = 'dots'
    if (qrDots === 'diamond') dotType = 'classy'
    if (qrDots === 'small') dotType = 'extra-rounded'

    const options = {
      width: size,
      height: size,
      data: value,
      margin: margin * 5, // Convert margin to pixels roughly
      qrOptions: {
        errorCorrectionLevel: 'H'
      },
      imageOptions: {
        hideBackgroundDots: true,
        imageSize: 0.3,
        margin: 5
      },
      dotsOptions: {
        color: fgColor,
        type: dotType
      },
      backgroundOptions: {
        color: bgColor
      },
      image: logoUrl || undefined,
      cornersSquareOptions: {
        color: fgColor,
        type: dotType === 'dots' || dotType === 'extra-rounded' ? 'extra-rounded' : 'square'
      },
      cornersDotOptions: {
        color: fgColor,
        type: dotType === 'dots' || dotType === 'extra-rounded' ? 'dot' : 'square'
      }
    }

    if (!qrCode.current) {
      qrCode.current = new QRCodeStyling(options)
      if (ref.current) {
        qrCode.current.append(ref.current)
      }
    } else {
      qrCode.current.update(options)
    }
  }, [value, size, bgColor, fgColor, margin, logoUrl, qrDots])

  // Need to make sure the div has exact dimensions to prevent layout shifts
  // Also, qr-code-styling appends a canvas inside this div.
  return <div ref={ref} style={{ width: size, height: size }} />
}
