"use client";
import { useState } from "react";
import { Auth } from "./app_manager";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
function EditProfile({ isOpen, setIsOpen,user ,setUser}) {
  const [newUsername, setNewUserName] = useState(user?.username);
  const [newEmail, setNewEmail] = useState(user?.email);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const validateForm = () => {
    if (!newUsername || !newEmail) {
      setError("Please fill the inputs");
      return false;
    }
    if (!newEmail.endsWith("@gmail.com")) {
      setError("Invalid Email ,please enter valid email");
      return false;
    }
    return true;
  };

  const handleSave = async() => {
    setLoading(true);
    if (!validateForm()) {
      setLoading(false);
      return;
    }
    const auth = new Auth()
    const profileData = await auth.editProfile(newUsername,newEmail,user?.user_id)
    if(profileData.error){
        setError(profileData.error)
        setLoading(false)
        return
    }
    setUser({...user,username:newUsername,email:newEmail})
    setLoading(false)
    setIsOpen(false)

  };
  const inputStyle = `w-[300px] h-12 bg-[#F5F5F5] border-none focus:outline-none text-black focus:border-none rounded-sm p-1.5 mt-5`;

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogContent className={`flex justify-center items-center flex-col`}>
        <AlertDialogHeader>
          <AlertDialogTitle>Edit Profile....</AlertDialogTitle>
          <div
            onClick={() => setIsOpen(false)}
            className="text-xl  top-2 right-2 fixed font-bold cursor-pointer"
          >
            X
          </div>
        </AlertDialogHeader>
        {error && <p className="text-red-500">{error}</p>}
        <input
          type="text"
          placeholder="Enter Username: "
          onChange={(e) => setNewUserName(e.target.value)}
          value={newUsername}
          className={inputStyle}
        />
        <input
          type="text"
          placeholder="Enter Email: "
          onChange={(e) => setNewEmail(e.target.value)}
          value={newEmail}
          className={inputStyle}
        />
        <button
          onClick={handleSave}
          disabled={loading}
          className="bg-[#3B82F6] hover:bg-[#1c5abe] w-52 h-12 mt-10 rounded-full text-white font-semibold cursor-pointer"
        >
          {loading ? "Saving..." : "Save"}
        </button>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default EditProfile;
