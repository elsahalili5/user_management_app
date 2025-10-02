import axios from "axios";
import { useEffect, useState } from "react";
import { IoGridOutline, IoListOutline } from "react-icons/io5";
import { UserCard } from "../components/user-card";
import type { User } from "../lib/types";
import { IoArrowUpOutline, IoArrowDownOutline } from "react-icons/io5";

export function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [searchValue, setSearchValue] = useState("");
  const [isGridView, setIsGridView] = useState(true);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc" | null>(null);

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

  const sortedUsers = users.sort((a, b) =>
    sortOrder === "asc"
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name)
  );

  return (
    <div className="min-h-screen">
      <div className=" flex justify-between  m-6 items-center gap-3">
        <div className="min-w-[250px] flex-1">
          <input
            type="text"
            placeholder="Search user.."
            className=" w-full  focus:outline-none  h-10   pl-3  rounded-lg border border-gray-300 shadow focus:ring-2"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
          />
        </div>
        <div className="flex gap-6 items-center">
          <div className="flex items-center ">
            <IoArrowUpOutline
              onClick={() => setSortOrder("asc")}
              className="text-gray-800 w-6 h-6 cursor-pointer"
            />
            <IoArrowDownOutline
              onClick={() => setSortOrder("desc")}
              className="text-gray-800 w-6 h-6 cursor-pointer"
            />
          </div>

          <div className="flex items-center gap-1">
            <IoGridOutline
              onClick={() => setIsGridView(true)}
              className="text-gray-800 w-6 h-6 cursor-pointer"
            />
            <IoListOutline
              onClick={() => setIsGridView(false)}
              className="text-gray-800 w-7 h-7 cursor-pointer"
            />
          </div>
        </div>
      </div>
      <div className="m-6">
        <button className="cursor-pointer border rounded-lg  border-gray-900 py-2 px-4 hover:bg-gray-900 hover:text-white">
          Add User
        </button>
      </div>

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
          (sortedUsers ?? users)
            .filter(
              (user) =>
                user.name.toLowerCase().includes(searchValue.toLowerCase()) ||
                user.email.toLowerCase().includes(searchValue.toLowerCase()) ||
                user.username.toLowerCase().includes(searchValue.toLowerCase())
            )
            .map((user) => (
              <UserCard key={user.id} user={user} onDelete={handleDelete} />
            ))
        )}
      </ul>
    </div>
  );
}
