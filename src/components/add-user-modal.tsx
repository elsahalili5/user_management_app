import { useRef, useState, type FormEvent, type ChangeEvent } from "react";
import type { User, FormData } from "../lib/types";

interface AddUserModalProps {
  onClose: () => void;
  onAdd: (user: User) => void;
}

const initialFormData = {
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

export function AddUserModal(props: AddUserModalProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [formData, setFormData] = useState<FormData>(initialFormData);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    let hasErrors = false;
    const newErrors: { name?: string; email?: string } = {};

    if (formData.name.trim() === "") {
      newErrors.name = "Name is a required field";
      hasErrors = true;
    }

    if (formData.email.trim() === "") {
      newErrors.email = "Email is a required field";
      hasErrors = true;
    }

    if (hasErrors) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    const newUser = {
      id: Date.now(),
      name: formData.name,
      username: formData.username,
      email: formData.email,
      phone: formData.phone,
      website: formData.website,
      company: {
        name: formData.company.name,
        catchPhrase: formData.company.catchPhrase,
        bs: formData.company.bs,
      },
      address: {
        street: formData.address.street,
        suite: formData.address.suite,
        city: formData.address.city,
        zipcode: formData.address.zipcode,
        geo: { lat: formData.address.geo.lat, lng: formData.address.geo.lng },
      },
    };

    console.log("Adding new user:", newUser);

    props.onAdd(newUser);
    setFormData(initialFormData);
  }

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
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/70">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg mx-auto p-6 bg-white rounded-lg shadow-lg flex flex-col gap-4"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Add New User</h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 gap-4">
          <input
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleOnChange}
            className="border p-2 rounded w-full  "
          />

          {errors.name && (
            <p className="text-red-500 text-xs sm:text-sm mt-1">
              {errors.name}
            </p>
          )}

          <input
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleOnChange}
            className="border p-2 rounded w-full"
          />
          <input
            name="email"
            placeholder="Email"
            type="email"
            value={formData.email}
            onChange={handleOnChange}
            className=" border  p-2 rounded w-full"
          />

          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}

          <input
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleOnChange}
            className="border p-2 rounded w-full"
          />
          <input
            name="website"
            placeholder="Website"
            value={formData.website}
            onChange={handleOnChange}
            className="border p-2 rounded w-full"
          />
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 sm:mb-2">Company</h3>
          <div className="grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <input
              name="company.name"
              placeholder="Company Name"
              value={formData.company.name}
              onChange={handleOnChange}
              className="border p-2 rounded w-full"
            />
            <input
              name="company.catchPhrase"
              placeholder="Catch Phrase"
              value={formData.company.catchPhrase}
              onChange={handleOnChange}
              className="border p-2 rounded w-full"
            />
            <input
              name="company.bs"
              placeholder="BS"
              value={formData.company.bs}
              onChange={handleOnChange}
              className="border p-2 rounded w-full"
            />
          </div>
        </div>

        <div>
          <h3 className=" sm:mb-2 text-gray-900 font-semibold">Address</h3>
          <div className="grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <input
              name="address.street"
              placeholder="Street"
              value={formData.address.street}
              onChange={handleOnChange}
              className="border p-2 rounded w-full"
            />
            <input
              name="address.suite"
              placeholder="Suite"
              value={formData.address.suite}
              onChange={handleOnChange}
              className="border p-2 rounded w-full"
            />
            <input
              name="address.city"
              placeholder="City"
              value={formData.address.city}
              onChange={handleOnChange}
              className="  w-full border p-2 rounded"
            />
            <input
              name="address.zipcode"
              placeholder="Zipcode"
              value={formData.address.zipcode}
              onChange={handleOnChange}
              className="border p-2 rounded w-full"
            />
            <input
              name="address.geo.lat"
              placeholder="Latitude"
              value={formData.address.geo.lat}
              onChange={handleOnChange}
              className="border p-2 rounded w-full"
            />
            <input
              name="address.geo.lng"
              placeholder="Longitude"
              value={formData.address.geo.lng}
              onChange={handleOnChange}
              className="border p-2 rounded w-full"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-4 sm:flex-row">
          <button
            type="button"
            onClick={props.onClose}
            className=" sm:w-auto px-4 py-2 rounded bg-gray-300  hover:bg-gray-400"
          >
            Cancel
          </button>
          <button
            type="submit"
            className=" px-4 py-2 rounded bg-blue-950 text-white hover:bg-gray-900  cursor-pointer"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
