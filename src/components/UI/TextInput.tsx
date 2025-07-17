interface Props {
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
}: Props) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className={`p-3 border border-gray-300 rounded placeholder-gray-500 ${fullWidth ? "w-full" : ""} ${className}`}
    />
  );
}
