import React from 'react';

const Input = ({ 
  label, 
  type = 'text', 
  name, 
  value, 
  onChange, 
  placeholder, 
  error,
  required = false
}) => {
  return (
    <div className="form-group">
      {label && <label className="form-label" htmlFor={name}>{label} {required && '*'}</label>}
      <input
        className="form-input"
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
      />
      {error && <span className="error-text">{error}</span>}
    </div>
  );
};

export default Input;
