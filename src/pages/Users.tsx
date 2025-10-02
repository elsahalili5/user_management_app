import axios from "axios";
import { useEffect, useState } from "react";
import { IoGridOutline, IoListOutline } from "react-icons/io5";
import { UserCard } from "../components/user-card";
import type { User } from "../lib/types";
import { IoArrowUpOutline, IoArrowDownOutline } from "react-icons/io5";
import { AddUserModal } from "../components/add-user-modal";
import { IoAdd } from "react-icons/io5";
export function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [searchValue, setSearchValue] = useState("");
  const [isGridView, setIsGridView] = useState(true);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc" | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        setErrorMessage(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleDelete = (id: number | string) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };
  const displayedUsers = sortOrder
    ? [...users].sort((a, b) =>
        sortOrder === "asc"
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name)
      )
    : users;

  return (
    <div className="min-h-screen bg-gray-200 flex flex-col">
      <div className=" flex sm:flex-row  justify-between p-6 items-center gap-3">
        <div className="w-[250px] flex-1">
          <input
            type="text"
            placeholder="Search user.."
            className=" w-full  focus:outline-none  h-10  bg-white pl-3  rounded-lg border border-gray-300 shadow focus:ring-2"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
          />
        </div>

        <div className="flex gap-6 items-center">
          <div className="flex items-center gap-2">
            <IoArrowUpOutline
              onClick={() => setSortOrder("asc")}
              className={`w-6 h-6 p-1 rounded cursor-pointer transition 
        ${
          sortOrder === "asc"
            ? "text-blue-950 bg-gray-400"
            : "text-gray-800 hover:text-blue-950 hover:bg-gray-200"
        }`}
            />
            <IoArrowDownOutline
              onClick={() => setSortOrder("desc")}
              className={`w-6 h-6 p-1 rounded cursor-pointer transition 
        ${
          sortOrder === "desc"
            ? "text-blue-950 bg-gray-400"
            : "text-gray-800 hover:text-blue-950 hover:bg-gray-200"
        }`}
            />
          </div>

          <div className="flex items-center gap-2">
            <IoGridOutline
              onClick={() => setIsGridView(true)}
              className={`w-6 h-6 p-1 rounded cursor-pointer transition 
        ${
          isGridView
            ? "text-blue-950 bg-gray-400"
            : "text-gray-800 hover:text-blue-950 hover:bg-gray-200"
        }`}
            />
            <IoListOutline
              onClick={() => setIsGridView(false)}
              className={`w-7 h-7 p-1 rounded cursor-pointer transition 
        ${
          !isGridView
            ? "text-blue-950 bg-gray-400"
            : "text-gray-800 hover:text-blue-950 hover:bg-gray-200"
        }`}
            />
          </div>
        </div>
      </div>

      <div className="m-6">
        <button
          onClick={() => setIsOpen(true)}
          className=" flex items-center  gap-1 cursor-pointer border rounded-lg  border-gray-900 py-1 px-3 hover:bg-gray-900 hover:text-white sm:py-2 sm:px-4"
        >
          <IoAdd className="h-5 w-5" /> Add User
        </button>
      </div>
      {isOpen && (
        <AddUserModal
          onClose={() => setIsOpen(false)}
          onAdd={(user) => {
            setUsers((prev) => [user, ...prev]);
          }}
        />
      )}
      <ul
        className={`m-5 grid gap-6 ${
          isGridView
            ? "sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
            : "grid-cols-1"
        }`}
      >
        {loading ? (
          <h1>Loading Users..</h1>
        ) : errorMessage ? (
          <h1>{errorMessage}</h1>
        ) : (
          displayedUsers
            .filter(
              (user) =>
                user.name.toLowerCase().includes(searchValue.toLowerCase()) ||
                user.email.toLowerCase().includes(searchValue.toLowerCase()) ||
                user.username.toLowerCase().includes(searchValue.toLowerCase())
            )
            .map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onDelete={handleDelete}
                onUpdate={(updatedUser) => {
                  setUsers((prev) =>
                    prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
                  );
                }}
              />
            ))
        )}
      </ul>
    </div>
  );
}
