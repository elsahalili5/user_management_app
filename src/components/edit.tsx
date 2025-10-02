import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import type { User, FormData } from "../lib/types";

interface EditUserModalProps {
  user: User;
  onClose: () => void;
  onUpdate: (user: User) => void;
}

export function EditUserModal({ user, onClose, onUpdate }: EditUserModalProps) {
  const [formData, setFormData] = useState<FormData>({
    id: user.id,
    name: user.name,
    username: user.username,
    email: user.email,
    phone: user.phone,
    website: user.website,
    company: { ...user.company },
    address: { ...user.address },
  });

  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function handleOnChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;

    if (name.startsWith("company.")) {
      setFormData((prev) => ({
        ...prev,
        company: { ...prev.company, [name.split(".")[1]]: value },
      }));
    } else if (name.startsWith("address.")) {
      setFormData((prev) => ({
        ...prev,
        address: { ...prev.address, [name.split(".")[1]]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onUpdate(formData as User);
    onClose();
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/70">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg mx-auto p-6 bg-white rounded-lg shadow-lg flex flex-col gap-4"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Edit User</h2>
        <input
          ref={inputRef}
          name="name"
          value={formData.name}
          onChange={handleOnChange}
          placeholder="Name"
          className="border p-2 rounded w-full"
        />
        <input
          name="email"
          value={formData.email}
          onChange={handleOnChange}
          placeholder="Email"
          className="border p-2 rounded w-full"
        />
        <div className="flex justify-end gap-2 mt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded bg-blue-950 text-white hover:bg-gray-900"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
