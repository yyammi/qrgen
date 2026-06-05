import { InstagramIcon } from '../Icons/Icons'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer-bar">
      <span className="footer-bar__star">✦</span>
      <span>Proyecto guardado de Yamoi - KBY 2026</span>
      <a 
        href="https://instagram.com/yamoi.kby" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="footer-bar__social"
        aria-label="Instagram"
      >
        <InstagramIcon />
      </a>
    </footer>
  )
}
