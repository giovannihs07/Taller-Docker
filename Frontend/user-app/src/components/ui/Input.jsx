import { useState } from 'react';

export default function Input({
  id,
  label,
  type = 'text',
  error,
  showPasswordToggle = false,
  ...props
}) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const shouldUsePasswordToggle = type === 'password' && showPasswordToggle;
  const inputType = shouldUsePasswordToggle && isPasswordVisible ? 'text' : type;

  return (
    <div className="form-field">
      {label && (
        <label htmlFor={id} className="form-field__label">
          {label}
        </label>
      )}

      {shouldUsePasswordToggle ? (
        <div className="form-field__input-wrapper">
          <input
            id={id}
            type={inputType}
            className={`form-field__input${error ? ' form-field__input--error' : ''}`}
            {...props}
          />

          <button
            type="button"
            className="form-field__toggle-password"
            aria-label={isPasswordVisible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            title={isPasswordVisible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            onClick={() => setIsPasswordVisible((prev) => !prev)}
          >
            {isPasswordVisible ? (
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M3 3l18 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M10.58 10.58A2 2 0 0 0 13.42 13.42" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M9.88 5.44A10.94 10.94 0 0 1 12 5.5c4.74 0 8.47 3.38 9.5 6.5-.89 2.1-2.75 4.26-5.08 5.42M6.13 6.13A15.7 15.7 0 0 0 2.5 12c1.03 3.12 4.76 6.5 9.5 6.5 1.56 0 3.02-.27 4.35-.76" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            )}
          </button>
        </div>
      ) : (
        <input id={id} type={type} className={`form-field__input${error ? ' form-field__input--error' : ''}`} {...props} />
      )}

      {error && <span className="form-field__error">{error}</span>}
    </div>
  );
}
