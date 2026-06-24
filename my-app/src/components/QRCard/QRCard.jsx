import { useRef } from 'react'
import StyledQRCode from './StyledQRCode'
import { DownloadIcon, EditIcon, RefreshIcon, QrIcon } from '../Icons/Icons'
import Button from '../Button/Button'
import UrlInput from '../Input/UrlInput'
import './QRCard.css'

function QRCard({
  url, setUrl, showQR, setShowQR,
  qrValue, setQrValue, qrColor, qrBgColor,
  qrSize, qrMargin, includeLogo, logoDataUrl,
  qrBorder, qrDots, qrFrame, qrName,
  onOpenCustomize, onOpenDownload
}) {
  const qrRef = useRef(null)

  const handleGenerate = () => {
    if (!url.trim()) return
    setQrValue(url.trim())
    setShowQR(true)
  }

  const handleReset = () => {
    setUrl('')
    setShowQR(false)
    setQrValue('')
  }

  return (
    <div className="qr-card">
      <UrlInput 
        value={url}
        onChange={setUrl}
        onGenerate={handleGenerate}
      />

      {showQR && qrValue ? (
        <div className="qr-display">
          <div className="qr-container">
            <div className={`qr-wrapper qr-border-${qrBorder} qr-frame-${qrFrame}`} ref={qrRef} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <StyledQRCode
                value={qrValue}
                size={qrSize}
                bgColor={qrBgColor}
                fgColor={qrColor}
                margin={qrMargin}
                logoUrl={includeLogo ? logoDataUrl : null}
                qrDots={qrDots}
              />
              {qrName && (
                <div className="qr-label-text" style={{ 
                  textAlign: 'center', 
                  marginTop: '12px', 
                  color: qrColor, 
                  fontFamily: 'var(--font-display)', 
                  fontWeight: '600',
                  fontSize: '13px',
                  wordBreak: 'break-all',
                  maxWidth: qrSize
                }}>
                  {qrName}
                </div>
              )}
            </div>
            
            <div className="qr-side-actions">
              <button
                className="qr-side-btn"
                onClick={onOpenCustomize}
                title="Personalizar"
                aria-label="Personalizar QR"
              >
                <EditIcon />
              </button>
              <span className="qr-side-label">Editar<br/>estilo</span>
            </div>
          </div>

          <div className="actions">
            <Button variant="primary" onClick={onOpenDownload}>
              <DownloadIcon />
              Descargar imagen
            </Button>

            <Button variant="secondary" onClick={handleReset}>
              <RefreshIcon />
              Generar otro QR
            </Button>
          </div>
        </div>
      ) : (
        <div className="empty-state">
          <div className="qr-container">
             <div className="qr-wrapper empty-wrapper">
                <QrIcon />
             </div>
             <div className="qr-side-actions">
              <button
                className="qr-side-btn qr-side-btn--disabled"
                disabled
              >
                <EditIcon />
              </button>
              <span className="qr-side-label">Editar<br/>estilo</span>
            </div>
          </div>
          
          <div className="actions">
            <Button variant="primary" onClick={handleGenerate} disabled={!url.trim()}>
              <DownloadIcon />
              Descargar imagen
            </Button>

            <Button variant="secondary" onClick={handleReset}>
              <RefreshIcon />
              Generar otro QR
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export default QRCard
