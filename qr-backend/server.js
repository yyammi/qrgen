import express from 'express'
import cors from 'cors'
import multer from 'multer'

const app = express()
const PORT = 3001

// Middlewares
app.use(cors())
app.use(express.json())

// Configurar multer en memoria para no consumir almacenamiento local
const storage = multer.memoryStorage()
const upload = multer({ storage: storage })

// Endpoint de subida a la nube (Catbox)
app.post('/api/upload', upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No se subió ningún archivo' })
  }

  try {
    const formData = new FormData()
    formData.append('reqtype', 'fileupload')
    
    // Crear un blob con el contenido en memoria
    const blob = new Blob([req.file.buffer], { type: req.file.mimetype })
    formData.append('fileToUpload', blob, req.file.originalname)

    console.log(`☁️ Subiendo "${req.file.originalname}" a la nube (Catbox)...`)
    
    const response = await fetch('https://catbox.moe/user/api.php', {
      method: 'POST',
      body: formData
    })

    if (!response.ok) {
      throw new Error(`Catbox respondió con código ${response.status}`)
    }

    const fileUrl = await response.text()
    const cleanUrl = fileUrl.trim()

    console.log(`✅ Archivo subido con éxito: ${cleanUrl}`)

    res.json({
      message: 'Archivo subido con éxito a la nube',
      url: cleanUrl,
      filename: req.file.originalname
    })
  } catch (error) {
    console.error('⚠️ Error al subir archivo a la nube:', error)
    res.status(500).json({ error: 'Error al subir el archivo a la nube' })
  }
})

app.listen(PORT, () => {
  console.log(`🚀 Servidor de subida a la nube corriendo localmente en:`)
  console.log(`   - http://localhost:${PORT}`)
})
