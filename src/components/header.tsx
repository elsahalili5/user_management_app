import { NavLink } from "react-router-dom";
// import { IoPeopleOutline } from "react-icons/io5";
import { IoPeopleCircle } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/users", label: "Users" },
];
export function Header() {
  const navigate = useNavigate();

  return (
    <header className="bg-gray-900 shadow-md">
      <div className="flex items-center justify-between p-4 md:p-6">
        <div className="flex items-center ">
          <IoPeopleCircle className="w-12 h-12 text-white" />;
          {/* <IoPeopleCircleOutline className="w-10 h-10 text-gray-200" /> */}
          <h1
            onClick={() => navigate("/users")}
            className="text-2xl font-bold text-white cursor-pointer hover:text-gray-300"
          >
            UserManage
          </h1>
        </div>

        <nav className="flex gap-6">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-black pb-1 ${
                  isActive
                    ? "border-b-2 border-white text-white "
                    : "hover:border-b-2 hover:border-white text-white"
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
