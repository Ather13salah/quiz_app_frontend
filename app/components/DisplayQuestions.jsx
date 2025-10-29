"use client";
import { useSearchParams } from "next/navigation";

import { useState, useEffect } from "react";
import useCounter from "./Counter";
import { toast } from "sonner";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import DisplayButtons from "./DisplayButtons";
import { getUserID, QuizManager } from "./app_manager";
function DisplayQuestions({ questions, setResult, setResultInfo }) {
  const { timer, reset } = useCounter();
  const [answers, setAnswers] = useState({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [loading, setLoading] = useState(false); // ✅ state
  const [userId, setUserId] = useState(""); // ✅ state
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const rawColor = searchParams.get("color");
  const level = searchParams.get("level");
  const color = decodeURIComponent(rawColor);

  const quizManager = new QuizManager();

  useEffect(() => {
    const id = getUserID();
    if (id) setUserId(id);
  }, []);
  const handleChange = (dir) => {
    if (currentQuestion < questions.length - 1) {
      dir === "next"
        ? setCurrentQuestion((prev) => prev + 1)
        : setCurrentQuestion((prev) => prev - 1);

      reset();
    }
  };
  const handleSubmit = async () => {
    if (!userId) return;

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

  useEffect(() => {
    if (timer === 0 && currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      reset();
    }
    if (timer === 0 && currentQuestion === questions.length - 1) handleSubmit();
  }, [timer]);
  const handleSelect = (questionId, option) => {
    setAnswers((prev) => ({
      ...prev,

      [questionId]: {
        question_id: questionId,
        answer: option,
      },
    }));
  };

  return (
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
            className=" bg-gray-100 w-96 items-center pl-4 h-12 rounded-sm  text-center mt-3 flex justify-start"
           
            key={`${questions[currentQuestion]?.question_id}-${index}`}
          >
            <label htmlFor={option}>
              <RadioGroupItem
                value={option}
                className={`mr-1.5`}
                id={option}
              />
              {option}
            </label>
          </div>
        ))}
      </RadioGroup>

      <DisplayButtons
        color={color}
        currentQuestion={currentQuestion}
        submit={handleSubmit}
        handleChange={handleChange}
      />
    </>
  );
}

export default DisplayQuestions;
