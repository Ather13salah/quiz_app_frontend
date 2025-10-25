import React from "react";

function NoQuestions() {
  return (
    <div className=" flex flex-col ">
      <div className="font-bold text-3xl text-black">No Questions Found</div>
      <button
        className="w-60 h-12 bg-black text-white cursor-pointer rounded-full mt-5 "
        onClick={() => {
          window.location.href = "/";
        }}
      >
        Back to Home
      </button>
    </div>
  );
}

export default NoQuestions;
