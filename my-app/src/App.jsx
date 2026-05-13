import { useState } from 'react'
import { QRCodeCanvas } from 'qrcode.react'
import './App.css'

function App() {
  const [texto, setTexto] = useState('')

  const descargarQR = () => {
    const canvas = document.getElementById('qr')

    const pngUrl = canvas
      .toDataURL('image/png')
      .replace('image/png', 'image/octet-stream')

    const downloadLink = document.createElement('a')

    downloadLink.href = pngUrl
    downloadLink.download = 'mi-qr.png'
    downloadLink.click()
  }

  return (
    <div className="container">
      <h1>Generador de QR</h1>

      <input
        type="text"
        placeholder="Pegá un link..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      {texto && (
        <>
          <QRCodeCanvas
            id="qr"
            value={texto}
            size={220}
          />

          <button onClick={descargarQR}>
            Descargar QR
          </button>
        </>
      )}
    </div>
  )
}

export default App