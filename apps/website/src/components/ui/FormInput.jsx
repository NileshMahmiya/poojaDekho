import React from "react";

export function FormInput({
  id,
  name,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  touched,
  required = false,
  helperText,
  autoComplete,
  disabled = false,
  rightElement = null,
  className = "",
  labelRight = null,
}) {
  const inputId = id || name;
  const showError = Boolean(touched && error);

  return (
    <div className={`w-full ${className}`}>
      {(label || labelRight) && (
        <div className="mb-1.5 flex items-center justify-between gap-2">
          {label && (
            <label
              htmlFor={inputId}
              className="text-xs font-medium tracking-[0.08em] text-brown uppercase"
            >
              {label}
              {required && (
                <span className="ml-0.5 text-saffron" aria-hidden="true">
                  *
                </span>
              )}
            </label>
          )}
          {labelRight}
        </div>
      )}

      <div className="relative">
        <input
          id={inputId}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          aria-invalid={showError ? "true" : "false"}
          aria-describedby={
            showError
              ? `${inputId}-error`
              : helperText
              ? `${inputId}-helper`
              : undefined
          }
          className={`w-full rounded-sm border bg-ivory px-3.5 py-2.5 text-sm text-brown placeholder:text-ink-muted/55 transition-colors duration-200 focus:outline-none disabled:cursor-not-allowed disabled:bg-parchment/60 ${
            rightElement ? "pr-11" : ""
          } ${
            showError
              ? "border-kumkum focus:border-kumkum focus:ring-2 focus:ring-kumkum/15"
              : "border-gold/40 hover:border-gold/70 focus:border-saffron focus:ring-2 focus:ring-saffron/15"
          }`}
        />
        {rightElement && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3">
            {rightElement}
          </div>
        )}
      </div>

      {showError ? (
        <p
          id={`${inputId}-error`}
          role="alert"
          className="mt-1.5 text-xs text-kumkum"
        >
          {error}
        </p>
      ) : helperText ? (
        <p
          id={`${inputId}-helper`}
          className="mt-1.5 text-xs text-ink-muted"
        >
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
