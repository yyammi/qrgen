import { useState, useRef } from 'react'
import { ArrowIcon, PaperclipIcon, LoaderIcon } from '../Icons/Icons'
import './UrlInput.css'

export default function UrlInput({ 
  value, 
  onChange, 
  onGenerate, 
  placeholder = "https://tulink.com" 
}) {
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef(null)

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !isUploading) onGenerate()
  }

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    
    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('http://localhost:3001/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Error al subir el archivo')
      }

      const data = await response.json()
      
      setIsUploading(false)
      onChange(data.url) // Set the direct file URL returned by the backend
      
      // Auto-generar el QR después de subir el archivo
      setTimeout(() => onGenerate(), 50)
      
    } catch (error) {
      console.error('Upload failed:', error)
      setIsUploading(false)
      // Opcional: mostrar un Toast de error aquí si lo tuvieras disponible
    }
    
    // Limpiar el input para permitir subir el mismo archivo nuevamente si se borra
    e.target.value = ''
  }

  return (
    <div className="input-section">
      <label className="input-section__label" htmlFor="url-input">
        Ingresa tu enlace o adjunta un archivo
      </label>
      <div className="input-group">
        <input
          id="url-input"
          className="input-group__field"
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          disabled={isUploading}
        />
        
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />

        <div className="input-group__actions">
          <button
            className="input-group__action input-group__attach"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            aria-label="Adjuntar archivo"
            title="Adjuntar archivo"
          >
            {isUploading ? <LoaderIcon /> : <PaperclipIcon />}
          </button>

          <button
            className="input-group__action input-group__submit"
            onClick={onGenerate}
            disabled={isUploading}
            aria-label="Generar QR"
            title="Generar QR"
          >
            <ArrowIcon />
          </button>
        </div>
      </div>
    </div>
  )
}

