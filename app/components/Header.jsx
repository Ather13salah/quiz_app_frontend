"use client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Auth, getUserID, userInfo } from "./app_manager";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
function Header() {
  const [userId, setUserId] = useState("");
  const [user, setUser] = useState({});
  const router = useRouter();
  const auth = new Auth();
  let name = user?.username;

  const handleLogout = async () => {
    const request = await auth.logOut();
    if (request.message) {
      window.location.href = "/login";
    }
  };
  useEffect(() => {
    setUserId(getUserID());
  }, []);

  useEffect(() => {
    const get = async () => {
      if (!userId) return;
      const u = await userInfo(userId);
      if (u?.error) toast(u?.error);
      setUser(u.user);
    };
    get();
  }, [userId]);
  return (
    <div className="relative">
      <div className="absolute top-2 left-5 text-black text-2xl font-bold">
        Quizakoroo
      </div>
      <div className="absolute top-2 right-5">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline " className={`cursor-pointer`}>
              {name ? name?.charAt(0).toUpperCase() + name?.slice(1) : "User"}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-64 relative" align="start">
            <DropdownMenuLabel>My account</DropdownMenuLabel>
            <DropdownMenuGroup className={`flex justify-start  flex-col`}>
              <DropdownMenuItem onClick={() => router.push("/profile")}>
                Name:
                {name ? name?.charAt(0).toUpperCase() + name?.slice(1) : ""}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push("/profile")}>
                E-mail: {user?.email}
              </DropdownMenuItem>
              <Button
                onClick={handleLogout}
                className={`mt-2 hover:bg-[#1c5abe] bg-[#3B82F6] cursor-pointer text-white `}
              >
                Logout
              </Button>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

export default Header;
