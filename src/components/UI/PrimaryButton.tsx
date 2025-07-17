import { ButtonHTMLAttributes } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export default function PrimaryButton({ children, ...rest }: Props) {
  return (
    <button
      {...rest}
      className="w-full h-16 rounded-[32px] bg-[#111] text-white font-semibold mt-2"
    >
      {children}
    </button>
  );
}
