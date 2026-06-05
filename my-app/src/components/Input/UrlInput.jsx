import { ArrowIcon } from '../Icons/Icons'
import './UrlInput.css'

export default function UrlInput({ 
  value, 
  onChange, 
  onGenerate, 
  placeholder = "https://tulink.com" 
}) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') onGenerate()
  }

  return (
    <div className="input-section">
      <label className="input-section__label" htmlFor="url-input">
        Ingresa tu enlace
      </label>
      <div className="input-group">
        <input
          id="url-input"
          className="input-group__field"
          type="url"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          autoComplete="off"
        />
        <button
          className="input-group__action"
          onClick={onGenerate}
          aria-label="Generar QR"
          title="Generar QR"
        >
          <ArrowIcon />
        </button>
      </div>
    </div>
  )
}
