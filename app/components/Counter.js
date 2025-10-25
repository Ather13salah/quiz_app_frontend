'use client';
import { useState, useEffect } from "react";

function useCounter() {
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    const id = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          clearInterval(id); // يوقف العداد عند 0
          return 0;

        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(id); // تنظيف المؤقت
  }, [timer]); // يتنفذ مرة واحدة فقط
  function reset(){
    setTimer(30)
  }
  return {timer,reset}
}

export default useCounter;
