// InputField.js
import React, { useState } from 'react';

function InputField({ id, label, value, onChange, validate, type = "text" }) {
  const [error, setError] = useState('');

  const handleBlur = () => {
    const validationError = validate(value);
    setError(validationError);
  };

  return (
    <div>
      <p className="input-label">{label}</p>
      <input className="input-field"
        placeholder={label}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={handleBlur}
      />
      <p className="input-error" id={id}>{error}</p>
    </div>
  );
}

export default InputField;
