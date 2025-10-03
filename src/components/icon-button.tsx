import type { IconType } from "react-icons";

interface IconButtonProps {
  IconComponent: IconType;
  isSelected?: boolean;
  onClick?: () => void;
}

export function IconButton(props: IconButtonProps) {
  return (
    <props.IconComponent
      onClick={props.onClick}
      className={`w-7 h-7 p-1 rounded cursor-pointer transition ${
        props.isSelected
          ? "text-red-950 bg-gray-400"
          : "text-gray-800 hover:text-blue-950 hover:bg-gray-200 bg-gray-100"
      }`}
    />
  );
}
