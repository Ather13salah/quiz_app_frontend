"use client";
import { useEffect, useState } from "react";
import { getUserID, userInfo } from "../components/app_manager";
import DisplayTable from "../components/DisplayTable";
import { toast } from "sonner";
import EditProfile from "../components/EditProfile";
import { useRouter } from "next/navigation";
function Page() {
  const [user, setUser] = useState({});
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const id = getUserID();
    if (!id) return;
    const getUser = async () => {
      const u = await userInfo(id);
      if (u?.error) {
        toast(u.error);
        return;
      }

      setUser(u.user);
    };
    getUser();
  }, []);
  let name = user?.username;
  let email = user?.email;
  const editProps = { isOpen, setIsOpen, user, setUser };
  return (
    <div className=" w-screen h-screen flex flex-col items-center pt-10 bg-white text-black">
      <div className="  mt-4 text-black">
        <h1 className="text-xl font-bold">
          {name ? name.charAt(0).toUpperCase() + name.slice(1) : ""}
        </h1>
        <div className="mt-2">
          <p>{email}</p>
        </div>
        <button
          onClick={() => {
            setIsOpen(true);
          }}
          className="w-30 h-8 mr-4 mt-2  hover:bg-black hover:text-white hover:-translate-y-1.5 duration-500 bg-gray-200 rounded-md outline-none cursor-pointer"
        >
          Edit Profile
        </button>
        <button
          onClick={() => {
            router.push("/");
          }}
          className="w-30 h-8 mt-2 transition-all  hover:bg-black hover:-translate-y-1.5 duration-500 hover:text-white bg-gray-200 rounded-md outline-none cursor-pointer"
        >
          Back To Home
        </button>
        <div className="text-2xl mt-5 w-full justify-start font-bold ">
          Grades History
        </div>
        <DisplayTable/>
      </div>

      {isOpen && <EditProfile {...editProps} />}
    </div>
  );
}

export default Page;
