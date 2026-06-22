"use client";

import { forwardRef, type InputHTMLAttributes } from "react";
import { formatRussianPhone, getRussianPhoneDigits } from "@/lib/lead";

type PhoneInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "inputMode" | "value" | "onChange"> & {
  value?: string;
  onChange: (value: string) => void;
};

export const PhoneInput = forwardRef<HTMLInputElement, PhoneInputProps>(function PhoneInput(
  { value = "", onChange, onFocus, onBlur, onKeyDown, ...props },
  ref,
) {
  return (
    <input
      {...props}
      ref={ref}
      type="tel"
      inputMode="tel"
      autoComplete="tel"
      value={value}
      onChange={(event) => onChange(formatRussianPhone(event.target.value))}
      onFocus={onFocus}
      onKeyDown={(event) => {
        const input = event.currentTarget;
        const caretAtEnd = input.selectionStart === value.length && input.selectionEnd === value.length;

        if (event.key === "Backspace" && caretAtEnd && value) {
          event.preventDefault();
          const digits = getRussianPhoneDigits(value);
          onChange(digits.length <= 1 ? "" : formatRussianPhone(digits.slice(0, -1)));
        }

        onKeyDown?.(event);
      }}
      onBlur={(event) => {
        if (getRussianPhoneDigits(value).length <= 1) onChange("");
        onBlur?.(event);
      }}
    />
  );
});
