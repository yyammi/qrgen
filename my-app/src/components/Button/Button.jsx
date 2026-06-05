import './Button.css'

export default function Button({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) {
  const variantClass = `btn--${variant}`
  
  return (
    <button 
      className={`btn ${variantClass} ${className}`.trim()} 
      {...props}
    >
      {children}
    </button>
  )
}
