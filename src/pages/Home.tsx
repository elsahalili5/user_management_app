// import { IoPeopleOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { IoPeopleCircle } from "react-icons/io5";

export function Home() {
  const navigate = useNavigate();

  return (
    <div className=" flex items-center  justify-center bg-gradient-to-r from-gray-900 to-gray-700 h-screen  sm:h-[calc(100vh-160px)]">
      <div className="text-center">
        <div className="flex justify-center mb-2 sm:mb-4">
          <IoPeopleCircle className="w-30 h-30 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-2 sm:text-5xl  ">
          UserManage
        </h1>
        <p className="text-gray-300 mb-3 sm:mb-6 text-m sm:text-xl px-3  py-2 sm:p-6 ">
          Manage your users effortlessly and keep your system organized
        </p>
        <button
          onClick={() => navigate("/users")}
          className="  py-2 px-4 sm:px-6 cursor-pointer bg-white text-gray-900 font-semibold rounded-lg  hover:bg-gray-200  "
        >
          Continue
        </button>
      </div>
    </div>
  );
}
