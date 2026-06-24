import { useRef } from 'react'
import { jsPDF } from 'jspdf'
import { CloseIcon, ImageIcon, FileIcon } from '../Icons/Icons'
import Button from '../Button/Button'
import StyledQRCode from '../QRCard/StyledQRCode'
import './DownloadModal.css'

function DownloadModal({
  isOpen,
  onClose,
  qrValue,
  qrColor,
  qrBgColor,
  qrMargin,
  includeLogo,
  logoDataUrl,
  qrBorder,
  qrDots,
  qrFrame,
  qrName,
  showToast
}) {
  const previewRef = useRef(null)
  
  if (!isOpen) return null

  /* Download as JPG */
  const downloadJPG = () => {
    const canvas = previewRef.current?.querySelector('canvas')
    if (!canvas) return

    const newCanvas = document.createElement('canvas')
    const padding = 40
    const textHeight = qrName ? 30 : 0
    newCanvas.width = canvas.width + padding * 2
    newCanvas.height = canvas.height + padding * 2 + textHeight
    const ctx = newCanvas.getContext('2d')

    ctx.fillStyle = qrBgColor
    ctx.fillRect(0, 0, newCanvas.width, newCanvas.height)
    ctx.drawImage(canvas, padding, padding)

    if (qrName) {
      ctx.fillStyle = qrColor
      ctx.font = 'bold 16px Inter, system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(qrName, newCanvas.width / 2, canvas.height + padding + 18)
    }

    const link = document.createElement('a')
    link.download = (qrName ? qrName.toLowerCase().replace(/[^a-z0-9]+/g, '-') : 'qr-code') + '.jpg'
    link.href = newCanvas.toDataURL('image/jpeg', 0.95)
    link.click()
    showToast('¡Descargado como JPG!')
    onClose()
  }

  /* Download as PDF */
  const downloadPDF = () => {
    const canvas = previewRef.current?.querySelector('canvas')
    if (!canvas) return

    const newCanvas = document.createElement('canvas')
    const padding = 40
    newCanvas.width = canvas.width + padding * 2
    newCanvas.height = canvas.height + padding * 2
    const ctx = newCanvas.getContext('2d')

    ctx.fillStyle = qrBgColor
    ctx.fillRect(0, 0, newCanvas.width, newCanvas.height)
    ctx.drawImage(canvas, padding, padding)

    const imgData = newCanvas.toDataURL('image/jpeg', 0.95)
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    })

    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = pdf.internal.pageSize.getHeight()
    const qrSizeMM = 80
    const x = (pdfWidth - qrSizeMM) / 2
    const y = (pdfHeight - qrSizeMM) / 2 - 20

    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(18)
    pdf.setTextColor(40, 40, 40)
    pdf.text(qrName || 'Código QR', pdfWidth / 2, y - 15, { align: 'center' })

    pdf.addImage(imgData, 'JPEG', x, y, qrSizeMM, qrSizeMM)

    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(10)
    pdf.setTextColor(120, 120, 120)
    const displayUrl = qrValue.length > 60 ? qrValue.substring(0, 57) + '...' : qrValue
    pdf.text(displayUrl, pdfWidth / 2, y + qrSizeMM + 12, { align: 'center' })

    pdf.setFontSize(8)
    pdf.setTextColor(160, 160, 160)
    pdf.text('Generado con YAMOI · KBY 2026', pdfWidth / 2, pdfHeight - 15, { align: 'center' })

    pdf.save((qrName ? qrName.toLowerCase().replace(/[^a-z0-9]+/g, '-') : 'qr-code') + '.pdf')
    showToast('¡Descargado como PDF!')
    onClose()
  }

  return (
    <div className="download-overlay" onClick={(e) => {
      if (e.target === e.currentTarget) onClose()
    }}>
      <div className="download-modal" role="dialog" aria-labelledby="download-title">
        <div className="download-modal__header">
          <h2 id="download-title" className="download-modal__title">Previsualización y Descarga</h2>
          <button className="download-modal__close" onClick={onClose} aria-label="Cerrar">
            <CloseIcon />
          </button>
        </div>

        <div className="download-modal__preview-container">
          <div className={`download-modal__preview-wrapper qr-border-${qrBorder} qr-frame-${qrFrame}`} ref={previewRef} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: qrBgColor, padding: '16px', borderRadius: '12px' }}>
            <StyledQRCode
              value={qrValue}
              size={200}
              bgColor={qrBgColor}
              fgColor={qrColor}
              margin={qrMargin}
              logoUrl={includeLogo ? logoDataUrl : null}
              qrDots={qrDots}
            />
            {qrName && (
              <div style={{ 
                textAlign: 'center', 
                marginTop: '12px', 
                color: qrColor, 
                fontFamily: 'Inter, system-ui, sans-serif', 
                fontWeight: '600',
                fontSize: '13px',
                wordBreak: 'break-all',
                maxWidth: '200px'
              }}>
                {qrName}
              </div>
            )}
          </div>
          <p className="download-modal__url-preview">{qrValue}</p>
        </div>

        <div className="download-modal__actions">
          <Button variant="primary" className="download-btn-half" onClick={downloadJPG}>
            <ImageIcon />
            Descargar JPG
          </Button>
          <Button variant="secondary" className="download-btn-half" onClick={downloadPDF}>
            <FileIcon />
            Descargar PDF
          </Button>
        </div>
      </div>
    </div>
  )
}

export default DownloadModal
