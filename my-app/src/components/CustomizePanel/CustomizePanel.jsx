import { useRef } from 'react'
import { CloseIcon, UploadIcon } from '../Icons/Icons'
import './CustomizePanel.css'

const QR_COLORS = [
  '#000000', '#1a1a2e', '#2d1b69', '#8a64ff',
  '#e93670', '#ff6b35', '#06b6d4', '#10b981',
]

const BG_COLORS = [
  '#ffffff', '#f0f0f0', '#fef3c7', '#dbeafe',
  '#ede9fe', '#fce7f3', '#d1fae5', '#1a1a2e',
]

function CustomizePanel({
  isOpen, onClose,
  qrColor, setQrColor,
  qrBgColor, setQrBgColor,
  qrMargin, setQrMargin,
  includeLogo, setIncludeLogo,
  logoFile, setLogoFile,
  logoDataUrl, setLogoDataUrl,
  qrBorder, setQrBorder,
  qrDots, setQrDots,
  qrFrame, setQrFrame,
  qrName, setQrName
}) {
  const fileInputRef = useRef(null)

  if (!isOpen) return null

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setLogoFile(file)
    const reader = new FileReader()
    reader.onload = (ev) => {
      setLogoDataUrl(ev.target.result)
    }
    reader.readAsDataURL(file)
  }

  const removeLogo = () => {
    setLogoFile(null)
    setLogoDataUrl(null)
    setIncludeLogo(false)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  return (
    <div className="customize-panel" role="dialog" aria-label="Personaliza tu QR">
      <div className="customize-panel__header">
        <h2 className="customize-panel__title">Personaliza tu QR</h2>
        <button className="customize-panel__close" onClick={onClose} aria-label="Cerrar">
          <CloseIcon />
        </button>
      </div>

      <div className="customize-group">
        <label className="customize-group__label" htmlFor="qr-name-input">Nombre del QR</label>
        <input
          id="qr-name-input"
          type="text"
          className="customize-input-text"
          placeholder="Ej: Mi Tarea, Menú del Día"
          value={qrName}
          onChange={(e) => setQrName(e.target.value)}
          autoComplete="off"
        />
      </div>

      <div className="customize-group">
        <label className="customize-group__label">Color del QR</label>
        <div className="color-picker-row">
          {QR_COLORS.map((color) => (
            <button
              key={color}
              className={`color-swatch ${qrColor === color ? 'active' : ''}`}
              style={{ background: color }}
              onClick={() => setQrColor(color)}
              aria-label={`Color ${color}`}
              title={color}
            />
          ))}
        </div>
      </div>

      <div className="customize-group">
        <label className="customize-group__label">Color de fondo</label>
        <div className="color-picker-row">
          {BG_COLORS.map((color) => (
            <button
              key={color}
              className={`color-swatch ${qrBgColor === color ? 'active' : ''}`}
              style={{ background: color, border: color === '#ffffff' ? '2px solid rgba(255,255,255,0.3)' : undefined }}
              onClick={() => setQrBgColor(color)}
              aria-label={`Fondo ${color}`}
              title={color}
            />
          ))}
        </div>
      </div>

      <div className="customize-group">
        <label className="customize-group__label">Margen</label>
        <div className="margin-selector">
          <input
            type="range"
            min="0"
            max="6"
            value={qrMargin}
            onChange={(e) => setQrMargin(Number(e.target.value))}
          />
          <span className="margin-selector__value">{qrMargin}</span>
        </div>
      </div>

      <div className="customize-group">
        <label className="customize-group__label">Estilo de los bordes</label>
        <div className="shape-options">
          <button className={`shape-btn ${qrBorder === 'square' ? 'active' : ''}`} onClick={() => setQrBorder('square')}><span className="shape-icon square"></span></button>
          <button className={`shape-btn ${qrBorder === 'round-tr' ? 'active' : ''}`} onClick={() => setQrBorder('round-tr')}><span className="shape-icon round-tr"></span></button>
          <button className={`shape-btn ${qrBorder === 'round-all' ? 'active' : ''}`} onClick={() => setQrBorder('round-all')}><span className="shape-icon round-all"></span></button>
          <button className={`shape-btn ${qrBorder === 'circle' ? 'active' : ''}`} onClick={() => setQrBorder('circle')}><span className="shape-icon circle"></span></button>
        </div>
      </div>

      <div className="customize-group">
        <label className="customize-group__label">Puntos</label>
        <div className="shape-options">
          <button className={`shape-btn ${qrDots === 'square' ? 'active' : ''}`} onClick={() => setQrDots('square')}><span className="dot-icon square"></span></button>
          <button className={`shape-btn ${qrDots === 'circle' ? 'active' : ''}`} onClick={() => setQrDots('circle')}><span className="dot-icon circle"></span></button>
          <button className={`shape-btn ${qrDots === 'diamond' ? 'active' : ''}`} onClick={() => setQrDots('diamond')}><span className="dot-icon diamond"></span></button>
          <button className={`shape-btn ${qrDots === 'small' ? 'active' : ''}`} onClick={() => setQrDots('small')}><span className="dot-icon small"></span></button>
        </div>
      </div>

      <div className="customize-group logo-group">
        <div className="toggle-row">
          <span className="toggle-row__text">Logo en el centro</span>
          <label className="toggle">
            <input
              type="checkbox"
              checked={includeLogo}
              onChange={(e) => {
                const checked = e.target.checked
                setIncludeLogo(checked)
                if (checked && !logoDataUrl && fileInputRef.current) {
                  fileInputRef.current.click()
                }
              }}
            />
            <span className="toggle__slider"></span>
          </label>
        </div>
        <div className="logo-upload-row">
          <button
            className="logo-upload__btn"
            onClick={() => fileInputRef.current?.click()}
          >
            Subir logo
          </button>
          <div className="logo-preview">
            {logoDataUrl ? (
              <img src={logoDataUrl} alt="Logo" />
            ) : (
              <StarIcon size={20} />
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleLogoUpload}
            style={{ display: 'none' }}
          />
          {logoFile && (
            <button
              className="logo-upload__btn"
              onClick={removeLogo}
              style={{ color: '#ff5050', marginLeft: '8px', border: '1px solid rgba(255, 80, 80, 0.3)' }}
            >
              Quitar
            </button>
          )}
        </div>
      </div>

      <div className="customize-group">
        <label className="customize-group__label">Marco</label>
        <div className="shape-options">
          <button className={`shape-btn ${qrFrame === 'none' ? 'active' : ''}`} onClick={() => setQrFrame('none')}><span className="frame-icon none"></span></button>
          <button className={`shape-btn ${qrFrame === 'solid' ? 'active' : ''}`} onClick={() => setQrFrame('solid')}><span className="frame-icon solid"></span></button>
          <button className={`shape-btn ${qrFrame === 'dashed' ? 'active' : ''}`} onClick={() => setQrFrame('dashed')}><span className="frame-icon dashed"></span></button>
          <button className={`shape-btn ${qrFrame === 'brackets' ? 'active' : ''}`} onClick={() => setQrFrame('brackets')}><span className="frame-icon brackets"></span></button>
        </div>
      </div>
    </div>
  )
}

function StarIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{color: '#fff'}}>
      <path d="M12 2L12 22M2 12L22 12M4.93 4.93L19.07 19.07M19.07 4.93L4.93 19.07" strokeLinecap="round" />
    </svg>
  )
}

export default CustomizePanel
