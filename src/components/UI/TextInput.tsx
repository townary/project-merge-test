import { ChangeEvent } from "react";

interface Props {
  placeholder: string;
  type?: string;
  fullWidth?: boolean;
  className?: string;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
}

export default function TextInput({
  placeholder,
  type = "text",
  fullWidth = true,
  className = "",
  value,
  onChange,
}: Props) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`p-3 border border-gray-300 rounded placeholder-gray-500 ${
        fullWidth ? "w-full" : ""
      } ${className}`}
    />
  );
}
