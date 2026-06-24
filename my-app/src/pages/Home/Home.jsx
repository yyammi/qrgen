import { useState, useCallback } from 'react'
import Header from '../../components/Header/Header'
import QRCard from '../../components/QRCard/QRCard'
import CustomizePanel from '../../components/CustomizePanel/CustomizePanel'
import DownloadModal from '../../components/DownloadModal/DownloadModal'
import Toast from '../../components/Toast/Toast'
import Footer from '../../components/Footer/Footer'
import './Home.css'

export default function Home() {
  const [url, setUrl] = useState('')
  const [showQR, setShowQR] = useState(false)
  const [qrValue, setQrValue] = useState('')
  
  // Modals state
  const [showCustomize, setShowCustomize] = useState(false)
  const [showDownloadModal, setShowDownloadModal] = useState(false)
  const [toast, setToast] = useState(null)

  // QR customization state
  const [qrColor, setQrColor] = useState('#000000')
  const [qrBgColor, setQrBgColor] = useState('#ffffff')
  const [qrMargin, setQrMargin] = useState(2)
  const [includeLogo, setIncludeLogo] = useState(false)
  const [logoFile, setLogoFile] = useState(null)
  const [logoDataUrl, setLogoDataUrl] = useState(null)

  // Advanced styling state
  const [qrBorder, setQrBorder] = useState('square')
  const [qrDots, setQrDots] = useState('square')
  const [qrFrame, setQrFrame] = useState('none')
  const [qrName, setQrName] = useState('') // Nombre/Etiqueta del QR

  const showToast = useCallback((message) => {
    setToast(message)
    setTimeout(() => setToast(null), 3000)
  }, [])

  return (
    <div className="home-layout">
      <div className="aurora-bg"></div>

      <Toast message={toast} />

      <Header />

      <main className="main">
        <QRCard
          url={url}
          setUrl={setUrl}
          showQR={showQR}
          setShowQR={setShowQR}
          qrValue={qrValue}
          setQrValue={setQrValue}
          qrColor={qrColor}
          qrBgColor={qrBgColor}
          qrSize={200}
          qrMargin={qrMargin}
          includeLogo={includeLogo}
          logoDataUrl={logoDataUrl}
          qrBorder={qrBorder}
          qrDots={qrDots}
          qrFrame={qrFrame}
          qrName={qrName}
          onOpenCustomize={() => setShowCustomize(true)}
          onOpenDownload={() => setShowDownloadModal(true)}
        />
      </main>

      <Footer />

      <CustomizePanel
        isOpen={showCustomize}
        onClose={() => setShowCustomize(false)}
        qrColor={qrColor}
        setQrColor={setQrColor}
        qrBgColor={qrBgColor}
        setQrBgColor={setQrBgColor}
        qrMargin={qrMargin}
        setQrMargin={setQrMargin}
        includeLogo={includeLogo}
        setIncludeLogo={setIncludeLogo}
        logoFile={logoFile}
        setLogoFile={setLogoFile}
        logoDataUrl={logoDataUrl}
        setLogoDataUrl={setLogoDataUrl}
        qrBorder={qrBorder}
        setQrBorder={setQrBorder}
        qrDots={qrDots}
        setQrDots={setQrDots}
        qrFrame={qrFrame}
        setQrFrame={setQrFrame}
        qrName={qrName}
        setQrName={setQrName}
      />

      <DownloadModal
        isOpen={showDownloadModal}
        onClose={() => setShowDownloadModal(false)}
        qrValue={qrValue}
        qrColor={qrColor}
        qrBgColor={qrBgColor}
        qrMargin={qrMargin}
        includeLogo={includeLogo}
        logoDataUrl={logoDataUrl}
        qrBorder={qrBorder}
        qrDots={qrDots}
        qrFrame={qrFrame}
        qrName={qrName}
        showToast={showToast}
      />
    </div>
  )
}
