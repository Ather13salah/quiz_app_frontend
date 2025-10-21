"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { getUserID, QuizManager } from "../components/quiz_manager";
function page() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const rawColor = searchParams.get("color");
  const color = decodeURIComponent(rawColor);
  const [questions, setQuestions] = useState([]);
  const quizManager = new QuizManager();
  const [answers, setAnswers] = useState({});
  const [currentQuestion, setCurrentQuestion] = useState(0); // ✅ state
  const [userId, setUserId] = useState(""); // ✅ state
  const [result, setResult] = useState(false); // ✅ state
  const [loading, setLoading] = useState(false); // ✅ state
  const [resultInfo, setResultInfo] = useState({}); // ✅ state
  const router = useRouter();

  useEffect(()=>{
    setUserId(getUserID())
  },[])
  useEffect(() => {
    const get = async () => {
      setLoading(true);
      const questions = await quizManager.getQuestions(category);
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
    let payload = {user_id:userId, category: category, answers: { ...answers } };
    setLoading(true);
    const submitQuiz = await quizManager.submit(payload);
    if (submitQuiz.error) {
      console.log(submitQuiz.error);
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
    }
  };
  const handlePrev = () => {
    if (currentQuestion <= questions.length - 1) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  return (
    <div className="w-screen h-screen items-center flex justify-center flex-col">
      {loading ? (
        <div style={{ color: color }} className={``}>
          loading......
        </div>
      ) : result ? (
        <>
          <div style={{ color: color }} className="text-4xl font-bold">
            Congratulations
          </div>
          <div className={`text-xl  text-gray-400`}>Category: {category}</div>

          <div className="w-full flex justify-center flex-col items-center">
            youn answered{" "}
            <div style={{ color: color }} className="font-bold text-3xl">
              {resultInfo?.score}/{questions.length}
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
      ) : (
        <>
          <div style={{ color: color }} className={`text-2xl    font-bold`}>
            Category: {category}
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
      )}
    </div>
  );
}

export default page;
