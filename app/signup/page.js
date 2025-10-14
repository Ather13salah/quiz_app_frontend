"use client";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import Link from "next/link";
function page() {
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [isShow, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const validateData = () => {
    if (!username || !email || !password) {
      setError("Please Fill all the inputs");
      return false;
    }

    if (!email.endsWith("@gmail.com")) {
      setError("Invalid E-mail");
      return false;
    }
    if (password.length < 8) {
      setError("Password at least 8 characters");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validateData();
    if (!validation) return;
  };
  const inputStyle = `w-[300px] h-12 bg-[#F5F5F5] border-none focus:outline-none text-black focus:border-none rounded-sm p-1.5 mt-10`;
  const iconStyle = `mt-12 ml-2 text-2xl cursor-pointer`;
  return (
    <div className="w-screen h-screen flex bg-white relative">
      {/* الشريط العلوي */}
      <div className="absolute top-2 left-5 text-black text-2xl font-bold">
        Quizakoroo
      </div>

      <div className="absolute top-2 right-5 text-black text-lg font-semibold">
        Already have an account?{" "}
        <Link href="/login" className="text-[#3B82F6] hover:underline">
          <button className="w-24 cursor-pointer bg-gray-200 text-black hover:text-[#3B82F6] h-8 rounded-full">
            Login
          </button>
        </Link>
      </div>

      {/* المحتوى الرئيسي */}
      <div className="flex w-full h-full">
        {/* الجهة اليسار - الصورة والعبارة */}
        <div className="w-1/2 flex flex-col justify-center items-center">
          <img
            src="/logo.png"
            alt="logo"
            className="w-[400px] max-w-[80%]"
            loading="lazy"
          />
          <strong className="mt-8 text-black text-2xl font-bold text-center">
            Take a Quiz be more creative <br /> in your work
          </strong>
        </div>

        {/* الجهة اليمين - الفورم */}
        <form
          onSubmit={handleSubmit}
          className="w-1/2 flex flex-col justify-center items-center"
        >
          <div className="text-black text-2xl font-bold text-center">
            Welcome To Quizakoroo
          </div>

          {error && (
            <p className="text-red-500 text-2xl text-center mb-3">{error}</p>
          )}

          <input
            value={username}
            onChange={(e) => setUserName(e.target.value)}
            type="text"
            placeholder="User Name:"
            className={inputStyle}
          />
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="text"
            placeholder="Email:"
            className={inputStyle}
          />

          <div className="flex justify-center ml-4 items-center w-[500px] ">
            <input
              type={isShow ? "text" : "password"}
              placeholder="Password:"
              className={inputStyle}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {isShow ? (
              <FontAwesomeIcon
                className={iconStyle}
                onClick={() => setShow(false)}
                icon={faEyeSlash}
              />
            ) : (
              <FontAwesomeIcon
                className={iconStyle}
                onClick={() => setShow(true)}
                icon={faEye}
              />
            )}
          </div>

          <button className="bg-[#3B82F6] hover:bg-[#1c5abe] w-52 h-12 mt-10 rounded-full text-white font-semibold cursor-pointer">
            {loading ? "Sign up..." : "Sign up"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default page;
