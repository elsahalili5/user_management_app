import type { ChangeEventHandler } from "react";

interface TextInputProps {
  name: string;
  placeholder?: string;
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
  type?: string;
  inputRef?: React.Ref<HTMLInputElement>;
}

export function CustomInput({
  name,
  placeholder,
  value,
  onChange,
  type = "text",
  inputRef,
}: TextInputProps) {
  return (
    <input
      ref={inputRef}
      name={name}
      placeholder={placeholder}
      value={value}
      type={type}
      onChange={onChange}
      className="border p-2 rounded w-full"
    />
  );
}
