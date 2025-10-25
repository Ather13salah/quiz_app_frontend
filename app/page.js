"use client";
import { useEffect } from "react";
import MainContent from "./components/MainContent";
import { Auth } from "./components/quiz_manager";
export default function Home() {
  const auth = new Auth();

  useEffect(() => {
    const checkUser = async () => {
      const checkLoggned = await auth.checkAuth();
      if (!checkLoggned?.user) {
        window.location.href = "/signup";
      }
    };
    checkUser();
  }, []);

  return (
    <div className=" w-screen h-screen">
      <MainContent />
    </div>
  );
}
