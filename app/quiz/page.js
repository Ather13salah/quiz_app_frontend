"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { getUserID, QuizManager } from "../components/quiz_manager";
import Result from "../components/Result";
import { toast } from "sonner";
import NoQuestions from "../components/NoQuestions";
import useCounter from "../components/Counter";
function page() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const rawColor = searchParams.get("color");
  const level = searchParams.get("level");
  const color = decodeURIComponent(rawColor);
  const [questions, setQuestions] = useState([]);
  const quizManager = new QuizManager();
  const [answers, setAnswers] = useState({});
  const [currentQuestion, setCurrentQuestion] = useState(0); // ✅ state
  const [userId, setUserId] = useState(""); // ✅ state
  const [loading, setLoading] = useState(false); // ✅ state
  const [resultInfo, setResultInfo] = useState({}); // ✅ state
  const [result, setResult] = useState(false); // ✅ state
  const {timer,reset} = useCounter();

  useEffect(() => {
    setUserId(getUserID());
  }, []);
  useEffect(() => {
    const get = async () => {
      setLoading(true);
      const questions = await quizManager.getQuestions(category, level);
      if (questions.error) {
        console.log(questions.error);
        setLoading(false);
        return;
      }
      setLoading(false);
      setQuestions(questions.questions);
    };
    get();
  }, [userId]);
  const handleSelect = (questionId, option) => {
    setAnswers((prev) => ({
      ...prev,

      [questionId]: {
        question_id: questionId,
        answer: option,
      },
    }));
  };
  const handleSubmit = async () => {
    let payload = {
      user_id: userId,
      category: category,
      level: level,
      answers: { ...answers },
    };
    setLoading(true);
    const submitQuiz = await quizManager.submit(payload);
    if (submitQuiz.error) {
      toast(submitQuiz.error);
      setLoading(false);
      return;
    }
    setLoading(false);
    setResult(true);
    setResultInfo(submitQuiz);
  };
  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      reset();
    }
  };
  const handlePrev = () => {
    if (currentQuestion <= questions.length - 1) {
      setCurrentQuestion((prev) => prev - 1);
      reset()
    }
  };
  useEffect(() => {
    if (timer === 0) {
      setCurrentQuestion(prev => prev+1)
      reset() 
    }
  }, [timer]);

  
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
        <>
          <div
            style={{ color: color }}
            className={`text-2xl flex flex-col   font-bold`}
          >
            Category: {category}{" "}
            <div className="text-center ">
              Level:{" "}
              {level === "mid"
                ? "Medium"
                : level.charAt(0).toUpperCase() + level?.slice(1)}
              <div> Time: {timer}</div>
            </div>
          </div>
          <div style={{ color: color }} className={`my-2  font-bold text-3xl`}>
            {currentQuestion + 1}/{questions.length}
          </div>
          <div
            className="mt-3 text-2xl text-black"
            key={`${questions[currentQuestion]?.question_id}-2`}
          >
            {questions[currentQuestion]?.question}
          </div>
          <RadioGroup
            value={answers[questions[currentQuestion]?.question_id]?.answer}
            key={`${questions[currentQuestion]?.question_id}-1`}
            onValueChange={(value) =>
              handleSelect(questions[currentQuestion]?.question_id, value)
            }
          >
            {questions[currentQuestion]?.options?.map((option, index) => (
              <div
                key={`${questions[currentQuestion]?.question_id}-${index}`}
                className=" bg-gray-100 w-96 items-center pl-4 h-12 rounded-sm  text-center mt-3 flex justify-start"
              >
                <RadioGroupItem
                  value={option}
                  className={`mr-1.5`}
                  id={option}
                ></RadioGroupItem>
                <label htmlFor={option}>{option}</label>
              </div>
            ))}
          </RadioGroup>

          <div className="w-1/2 flex justify-center">
            {currentQuestion + 1 === questions.length ? (
              <button
                onClick={handleSubmit}
                style={{ backgroundColor: color }}
                className={`mt-2 w-60 h-12 rounded-full text-2xl text-white cursor-pointer`}
                type="submit"
              >
                Submit
              </button>
            ) : (
              <div>
                <button
                  onClick={handleNext}
                  style={{ backgroundColor: color }}
                  className={`mt-2 mr-1.5 w-52 h-12 rounded-full text-2xl text-white cursor-pointer`}
                >
                  Next Question
                </button>
                {currentQuestion > 0 && (
                  <button
                    onClick={handlePrev}
                    style={{ backgroundColor: color }}
                    className={`mt-2 w-60 h-12 rounded-full text-2xl text-white cursor-pointer`}
                  >
                    Previous Question
                  </button>
                )}
              </div>
            )}
          </div>
        </>
      ) : (
        <NoQuestions />
      )}
    </div>
  );
}

export default page;
