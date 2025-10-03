import {
  useRef,
  useEffect,
  useState,
  type FormEvent,
  type ChangeEvent,
} from "react";
import type { User, FormData } from "../lib/types";
import { CustomInput } from "./custom-input";

interface AddUserModalProps {
  onClose: () => void;
  onSave: (user: User) => void;
  editUser?: User;
}

const initialFormData: FormData = {
  id: "",
  name: "",
  username: "",
  email: "",
  phone: "",
  website: "",
  company: { name: "", catchPhrase: "", bs: "" },
  address: {
    street: "",
    suite: "",
    city: "",
    zipcode: "",
    geo: { lat: "", lng: "" },
  },
};

export function AddUserModal({ onClose, onSave, editUser }: AddUserModalProps) {
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  useEffect(() => {
    if (editUser) {
      setFormData(editUser);
      nameInputRef.current?.focus();
    } else {
      setFormData(initialFormData);
    }
  }, [editUser]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    const newErrors: { name?: string; email?: string } = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    const userToSave: User = {
      ...formData,
      id: editUser ? formData.id : Date.now(),
    };

    onSave(userToSave);

    if (!editUser) setFormData(initialFormData);
    onClose();
  }

  function handleOnChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;

    if (name.startsWith("company.")) {
      setFormData((prev) => ({
        ...prev,
        company: { ...prev.company, [name.split(".")[1]]: value },
      }));
    } else if (name.startsWith("address.")) {
      const keys = name.split(".");
      if (keys[1] === "geo") {
        setFormData((prev) => ({
          ...prev,
          address: {
            ...prev.address,
            geo: { ...prev.address.geo, [keys[2]]: value },
          },
        }));
      } else {
        setFormData((prev) => ({
          ...prev,
          address: { ...prev.address, [keys[1]]: value },
        }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/70">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg mx-auto p-6 bg-white rounded-lg shadow-lg flex flex-col gap-4"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">
          {editUser ? "Edit User" : "Add New User"}
        </h2>

        {errors.name && (
          <p className="text-red-500 text-xs sm:text-sm">{errors.name}</p>
        )}

        <div className="grid grid-cols-2 gap-4">
          <CustomInput
            name="name"
            placeholder="Name"
            value={formData.name}
            inputRef={nameInputRef}
            onChange={handleOnChange}
          />
          <CustomInput
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleOnChange}
          />
        </div>

        {errors.email && (
          <p className="text-red-500 text-xs sm:text-sm">{errors.email}</p>
        )}

        <div className="grid grid-cols-2 gap-4">
          <CustomInput
            name="email"
            placeholder="Email"
            type="email"
            value={formData.email}
            onChange={handleOnChange}
          />
          <CustomInput
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleOnChange}
          />
        </div>

        <CustomInput
          name="website"
          placeholder="Website"
          value={formData.website}
          onChange={handleOnChange}
        />

        <h3 className="font-semibold text-gray-900">Company</h3>
        <div className="grid grid-cols-3 gap-4">
          <CustomInput
            name="company.name"
            placeholder="Company Name"
            value={formData.company.name}
            onChange={handleOnChange}
          />
          <CustomInput
            name="company.catchPhrase"
            placeholder="Catch Phrase"
            value={formData.company.catchPhrase}
            onChange={handleOnChange}
          />
          <CustomInput
            name="company.bs"
            placeholder="BS"
            value={formData.company.bs}
            onChange={handleOnChange}
          />
        </div>

        <h3 className="font-semibold text-gray-900">Address</h3>
        <div className="grid grid-cols-3 gap-4">
          <CustomInput
            name="address.street"
            placeholder="Street"
            value={formData.address.street}
            onChange={handleOnChange}
          />
          <CustomInput
            name="address.suite"
            placeholder="Suite"
            value={formData.address.suite}
            onChange={handleOnChange}
          />
          <CustomInput
            name="address.city"
            placeholder="City"
            value={formData.address.city}
            onChange={handleOnChange}
          />
          <CustomInput
            name="address.zipcode"
            placeholder="Zipcode"
            value={formData.address.zipcode}
            onChange={handleOnChange}
          />
          <CustomInput
            name="address.geo.lat"
            placeholder="Latitude"
            value={formData.address.geo.lat}
            onChange={handleOnChange}
          />
          <CustomInput
            name="address.geo.lng"
            placeholder="Longitude"
            value={formData.address.geo.lng}
            onChange={handleOnChange}
          />
        </div>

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
            {editUser ? "Save" : "Add User"}
          </button>
        </div>
      </form>
    </div>
  );
}
