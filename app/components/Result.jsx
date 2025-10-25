'use client';
import { useRouter } from "next/navigation";

function Result({resultInfo,color,category}) {
    const router = useRouter();

  return (
    <>
      <div style={{ color: color }} className="text-4xl font-bold">
        Congratulations
      </div>
      <div className={`text-xl  text-gray-400`}>Category: {category}</div>

      <div className="w-full flex justify-center flex-col items-center">
        youn answered{" "}
        <div style={{ color: color }} className="font-bold text-3xl">
          {resultInfo?.score}/10
          <br />
          {resultInfo?.percentage}%
        </div>
        question correct
      </div>
      <button
        style={{ backgroundColor: color }}
        className="w-60 h-12 text-white cursor-pointer rounded-full mt-5 "
        onClick={() => {
          router.push("/");
        }}
      >
        Back to Home
      </button>
    </>
  );
}

export default Result;
