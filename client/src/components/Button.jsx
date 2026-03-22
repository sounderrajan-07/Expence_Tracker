import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  type = 'button', 
  disabled = false, 
  onClick, 
  fullWidth = false,
  icon: Icon
}) => {
  const baseClass = 'btn';
  const variantClass = `btn-${variant}`;
  const widthClass = fullWidth ? 'w-full' : '';
  const style = fullWidth ? { width: '100%' } : {};

  return (
    <button
      type={type}
      className={`${baseClass} ${variantClass} ${widthClass} ${className}`}
      disabled={disabled}
      onClick={onClick}
      style={{ ...style, opacity: disabled ? 0.7 : 1, cursor: disabled ? 'not-allowed' : 'pointer' }}
    >
      {Icon && <Icon size={18} />}
      {children}
    </button>
  );
};

export default Button;
