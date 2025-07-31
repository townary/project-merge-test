import { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  placeholder: string;
  type?: string;
  fullWidth?: boolean;
  className?: string;
}

export default function TextInput({
  placeholder,
  type = "text",
  fullWidth = true,
  className = "",
  ...rest
}: Props) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className={`p-3 border border-gray-300 rounded placeholder-gray-500 ${
        fullWidth ? "w-full" : ""
      } ${className}`}
      {...rest} // Spread any other props (onBlur, onFocus, etc.)
    />
  );
}
