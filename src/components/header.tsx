import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/users", label: "Users" },
];

export function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="flex items-center justify-between p-4 md:p-6">
        <h1 className="text-2xl font-bold t ext-gray-900">UserManage</h1>

        <nav className="flex gap-6">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-black pb-1 ${
                  isActive
                    ? "border-b-2 border-black"
                    : "hover:border-b-2 hover:border-gray-900"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
