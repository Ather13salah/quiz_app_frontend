'use client';
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Auth, userInfo } from "./components/quiz_manager";
// import {  faPen } from "@fortawesome/free-solid-svg-icons";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
export default function Home() {
  const handleLogout = async() =>{
    const auth = new Auth()
    const request = await auth.logOut()
    if(request.message){
      window.location.href = '/login'
    }
  }



  return (
    <div className="relative w-screen h-screen">
      <div className="absolute top-2 left-5 text-black text-2xl font-bold">
        Quizakoroo
      </div>
      <div className="absolute top-2 right-5">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline " className={`cursor-pointer`}>
              Ather
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-64 relative" align="start">
    
            <DropdownMenuLabel>My account</DropdownMenuLabel>
            <DropdownMenuGroup className={`flex justify-start  flex-col`} >
              <DropdownMenuItem>Name: Ather</DropdownMenuItem>
              <DropdownMenuItem>E-mail: athersalah13@gmail.com</DropdownMenuItem>
                <Button onClick={handleLogout} className={`mt-2 hover:bg-[#1c5abe] bg-[#3B82F6] cursor-pointer text-white `}>Logout</Button>

            
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
