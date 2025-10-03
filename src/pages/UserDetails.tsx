import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";
import { userServices } from "../services/user-services";
export function UserDetails() {
  const [user, setUser] = useState<any>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const params = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    const fetchUser = async () => {
      try {
        if (!params.id) return;
        const data = await userServices.fetchUserById(Number(params.id));
        setUser(data);
      } catch (error: any) {
        setErrorMessage(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [params.id]);

  if (loading) {
    return <div>loading..</div>;
  }
  if (errorMessage) {
    return <div>{errorMessage}</div>;
  }

  if (!user) {
    return (
      <div className="min-h-screen">
        <h1>User not found</h1>
        <button
          onClick={() => navigate("/users")}
          className="cursor-pointer border  border-gray-900 py-2 px-4"
        >
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="  bg-gray-100 p-6 flex overflow-scroll justify-center items-start  h-[calc(100vh-160px)]">
      <div className=" p-8 gap-5 flex flex-col bg-gray-200 rounded-lg ">
        <h1 className="text-3xl  font-semibold ">{user.name}</h1>
        <p className="text-gray-700 ">@{user.username}</p>
        <div className="flex  flex-col sm:flex-row  justify-between  gap-5 sm:gap-10">
          <div className="bg-white p-6 rounded-lg">
            <h2 className=" font-medium  text-lg text-gray-900">Contact</h2>
            <p className="text-gray-700">{user.email}</p>
            <p className="text-gray-700">{user.phone}</p>
            <p className="text-gray-700">{user.website}</p>
          </div>
          <div className=" flex flex-col gap-5">
            <div className="bg-white p-6  rounded-lg">
              <h2 className=" font-medium text-gray-900  text-lg ">Company</h2>
              <p className="text-gray-700 font-semibold">{user.company.name}</p>
              <p className="text-gray-700">{user.company.catchPhrase}</p>
              <p className="text-gray-700">{user.company.bs}</p>
            </div>

            <div className=" rounded-lg bg-white p-6">
              <h2 className="   font-medium  text-lg  text-gray-700 ">
                Address
              </h2>
              <p className="text-gray-700">
                {user.address.street}, {user.address.suite}
              </p>
              <p className="text-gray-700">
                {user.address.city}, {user.address.zipcode}
              </p>
              <p className="text-gray-700 ">
                Lat: {user.address.geo.lat}, Lng: {user.address.geo.lng}
              </p>
            </div>
          </div>
        </div>
        <div>
          <button
            onClick={() => navigate("/users")}
            className=" items-center flex gap-1 cursor-pointer border rounded-lg border-gray-900 py-2 px-4 hover:bg-gray-900 hover:text-white"
          >
            <IoArrowBack className="w-5 h-5" />
            Back
          </button>
        </div>
      </div>
    </div>
  );
}
