import { useEffect, useState } from "react";
import { UserCard } from "../components/user-card";
import type { User } from "../lib/types";
import { userServices } from "../services/user-services";
import { AddUserModal } from "../components/add-user-modal";
import { IoAdd } from "react-icons/io5";
import { UserFilter } from "../components/user-filter";

type SortOrderValue = "asc" | "desc" | null;

export function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [searchValue, setSearchValue] = useState("");
  const [isGridView, setIsGridView] = useState(true);
  const [sortOrder, setSortOrder] = useState<SortOrderValue>(null);

  const [modalUser, setModalUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await userServices.fetchUsers();
        setUsers(data);
      } catch (err: any) {
        setErrorMessage(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleDelete = (id: number | string) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  const handleSortOrderClick = (newSortOrderValue: SortOrderValue) => {
    setSortOrder((prev) =>
      prev === newSortOrderValue ? null : newSortOrderValue
    );
  };

  const displayedUsers = sortOrder
    ? [...users].sort((a, b) =>
        sortOrder === "asc"
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name)
      )
    : users;

  return (
    <div className="bg-gray-200 flex flex-col">
      <UserFilter
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        sortOrder={sortOrder}
        onSortOrderClick={handleSortOrderClick}
        isGridView={isGridView}
        onGridViewChange={setIsGridView}
      />

      <div className="m-6">
        <button
          onClick={() => setModalUser({} as User)}
          className="flex items-center gap-1 cursor-pointer border rounded-lg border-gray-900 py-1 px-3 hover:bg-gray-900 hover:text-white sm:py-2 sm:px-4"
        >
          <IoAdd className="h-5 w-5" /> Add User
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
          <h1 className="text-red-600">{errorMessage}</h1>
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
                onUpdate={(updatedUser) =>
                  setUsers((prev) =>
                    prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
                  )
                }
              />
            ))
        )}
      </ul>

      {modalUser && (
        <AddUserModal
          editUser={modalUser.id ? modalUser : undefined}
          onClose={() => setModalUser(null)}
          onSave={(user) => {
            if (modalUser.id) {
              setUsers((prev) =>
                prev.map((u) => (u.id === user.id ? user : u))
              );
            } else {
              setUsers((prev) => [user, ...prev]);
            }
            setModalUser(null);
          }}
        />
      )}
    </div>
  );
}
