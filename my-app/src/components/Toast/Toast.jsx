import { CheckIcon } from '../Icons/Icons'
import './Toast.css'

function Toast({ message }) {
  if (!message) return null

  return (
    <div className="toast" role="alert">
      <CheckIcon />
      {message}
    </div>
  )
}

export default Toast
