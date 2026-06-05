import { StarIcon } from '../Icons/Icons'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header__pill">
        <StarIcon size={20} />
      </div>
    </header>
  )
}

export default Header
