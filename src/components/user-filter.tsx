import {
  IoArrowUpOutline,
  IoArrowDownOutline,
  IoGridOutline,
  IoListOutline,
} from "react-icons/io5";
import { IconButton } from "../components/icon-button";
interface UserFilterProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  sortOrder: "asc" | "desc" | null;
  onSortOrderClick: (value: "asc" | "desc") => void;
  isGridView: boolean;
  onGridViewChange: (value: boolean) => void;
}

export function UserFilter({
  searchValue,
  onSearchChange,
  sortOrder,
  onSortOrderClick,
  isGridView,
  onGridViewChange,
}: UserFilterProps) {
  return (
    <div className="flex sm:flex-row justify-between p-6 items-center gap-3">
      <div className="w-[250px] flex-1">
        <input
          type="text"
          placeholder="Search user..."
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full focus:outline-none h-10 bg-white pl-3 rounded-lg border border-gray-300 shadow focus:ring-2"
        />
      </div>

      <div className="flex gap-6 items-center">
        <div className="flex items-center gap-2">
          <IconButton
            isSelected={sortOrder === "asc"}
            IconComponent={IoArrowUpOutline}
            onClick={() => onSortOrderClick("asc")}
          />
          <IconButton
            isSelected={sortOrder === "desc"}
            IconComponent={IoArrowDownOutline}
            onClick={() => onSortOrderClick("desc")}
          />
        </div>

        <div className="flex items-center gap-2">
          <IoGridOutline
            onClick={() => onGridViewChange(true)}
            className={`w-6 h-6 p-1 rounded cursor-pointer transition ${
              isGridView
                ? "text-blue-950 bg-gray-400"
                : "text-gray-800 hover:text-blue-950 hover:bg-gray-200"
            }`}
          />

          <IoListOutline
            onClick={() => onGridViewChange(false)}
            className={`w-7 h-7 p-1 rounded cursor-pointer transition ${
              !isGridView
                ? "text-blue-950 bg-gray-400"
                : "text-gray-800 hover:text-blue-950 hover:bg-gray-200"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
