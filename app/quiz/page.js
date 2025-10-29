"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { QuizManager } from "../components/app_manager";
import Result from "../components/Result";
import NoQuestions from "../components/NoQuestions";
import DisplayQuestions from "../components/DisplayQuestions";
import { toast } from "sonner";
function page() {
  const searchParams = useSearchParams();
  const rawColor = searchParams.get("color");
  const category = searchParams.get("category");
  const level = searchParams.get("level");
  const color = decodeURIComponent(rawColor);
  const [questions, setQuestions] = useState([]);
  const quizManager = new QuizManager();
  // ✅ state
  const [loading, setLoading] = useState(false); // ✅ state
  const [resultInfo, setResultInfo] = useState({}); // ✅ state
  const [result, setResult] = useState(false); // ✅ state

  useEffect(() => {
    const get = async () => {
      setLoading(true);

      const questions = await quizManager.getQuestions(category, level);
      if (questions.error) {
        toast(questions.error);
        setLoading(false);
        return;
      }
      setLoading(false);
      setQuestions(questions.questions);
    };
    get();
  }, []);
  
  return (
    <div className="w-screen h-screen items-center flex justify-center flex-col">
      {loading ? (
        <div style={{ color: color }} className={``}>
          loading......
        </div>
      ) : result ? (
        <>
          <Result category={category} color={color} resultInfo={resultInfo} />
        </>
      ) : questions?.length > 0 ? (
        <DisplayQuestions
          questions={questions}
          setResultInfo={setResultInfo}
          setResult={setResult}
        />
      ) : (
        <NoQuestions />
      )}
    </div>
  );
}

export default page;
