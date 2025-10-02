import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import type { User } from "../lib/types";
import { EditUserModal } from "../components/edit-user-modal";
interface UserCardProps {
  user: User;
  onDelete: (id: number | string) => void;
  onUpdate: (user: User) => void;
}

export function UserCard(props: UserCardProps) {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  if (!showModal) {
    return (
      <li key={props.user.id} className="p-6   shadow-md rounded bg-white  ">
        <h2 className="text-xl font-bold text-gray-900 mb-1">
          {props.user.name}
        </h2>
        <p className="text-gray-600  mb-1">{props.user.email}</p>
        <p className="text-gray-600  ">{props.user.company.name}</p>

        <div className="mt-2 flex gap-2">
          <button
            className="border-1 rounded-sm cursor-pointer border-blue-400 p-1 bg-blue text-blue-400 hover:bg-blue-100"
            onClick={() => navigate(`/users/${props.user.id}`)}
          >
            View
          </button>
          <button
            className="border-1 rounded-sm cursor-pointer border-blue-900 p-1 bg-blue text-blue-900 hover:bg-blue-200"
            onClick={() => setIsEditModalOpen(true)}
          >
            Edit
          </button>
          {isEditModalOpen && (
            <EditUserModal
              user={props.user}
              onClose={() => setIsEditModalOpen(false)}
              onUpdate={props.onUpdate}
            />
          )}
          <button
            className="border-1 rounded-sm cursor-pointer border-red-400 p-1 bg-red text-red-400 hover:bg-red-100"
            onClick={() => setShowModal(true)}
          >
            Delete
          </button>
        </div>
      </li>
    );
  }

  return (
    <div className=" bg-black/70 fixed flex inset-0 items-center justify-center ">
      <div className="bg-white p-6 rounded shadow-md">
        <p>Are you sure you want to delete {props.user.name}?</p>
        <div className="flex gap-4 mt-4 justify-end">
          <button
            className="border-1 rounded-sm cursor-pointer border-blue-400 p-1 bg-blue text-blue-400 hover:bg-blue-100"
            onClick={() => setShowModal(false)}
          >
            Cancel
          </button>
          <button
            className="border-1 rounded-sm cursor-pointer border-red-400 p-1 bg-red text-red-400 hover:bg-red-100"
            onClick={() => props.onDelete(props.user.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
