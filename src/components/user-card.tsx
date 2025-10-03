import { useNavigate } from "react-router-dom";
import { useState } from "react";
import type { User } from "../lib/types";
import { AddUserModal } from "../components/add-user-modal";

interface UserCardProps {
  user: User;
  onDelete: (id: number | string) => void;
  onUpdate: (user: User) => void;
}

export function UserCard({ user, onDelete, onUpdate }: UserCardProps) {
  const navigate = useNavigate();
  const [modalUser, setModalUser] = useState<User | null>(null);
  const [showDelete, setShowDelete] = useState(false);

  return (
    <>
      <li key={user.id} className="p-6 shadow-md rounded bg-white">
        <h2 className="text-xl font-bold text-gray-900 mb-1">{user.name}</h2>
        <p className="text-gray-600 mb-1">{user.email}</p>
        <p className="text-gray-600">{user.company.name}</p>

        <div className="mt-2 flex gap-2">
          <button
            className="border rounded-sm cursor-pointer border-blue-400 p-1 bg-blue text-blue-400 hover:bg-blue-100"
            onClick={() => navigate(`/users/${user.id}`)}
          >
            View
          </button>

          <button
            className="border rounded-sm cursor-pointer border-blue-900 p-1 bg-blue text-blue-900 hover:bg-blue-200"
            onClick={() => setModalUser(user)}
          >
            Edit
          </button>

          <button
            className="border rounded-sm cursor-pointer border-red-400 p-1 bg-red text-red-400 hover:bg-red-100"
            onClick={() => setShowDelete(true)}
          >
            Delete
          </button>
        </div>
      </li>

      {modalUser && (
        <AddUserModal
          editUser={modalUser}
          onClose={() => setModalUser(null)}
          onSave={onUpdate}
        />
      )}

      {showDelete && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
          <div className="bg-white p-6 rounded shadow-md w-80">
            <p>
              Are you sure you want to delete <strong>{user.name}</strong>?
            </p>
            <div className="flex gap-4 mt-4 justify-end">
              <button
                className="border rounded-sm cursor-pointer border-blue-400 p-1 bg-blue text-blue-400 hover:bg-blue-100"
                onClick={() => setShowDelete(false)}
              >
                Cancel
              </button>
              <button
                className="border rounded-sm cursor-pointer border-red-400 p-1 bg-red text-red-400 hover:bg-red-100"
                onClick={() => {
                  onDelete(user.id);
                  setShowDelete(false);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
