import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
function ChooseLevel({ isOpen, setIsOpen, color, category }) {
  const router = useRouter();
  const [level, setLevel] = useState("");
  const handleStartQuiz = () => {
    if (!level) {
      toast("Please, Choose level");
      return;
    }
    router.push(
      `/quiz?category=${category}&color=${encodeURIComponent(
        color
      )}&level=${level}`
    );
  };
  const handleChange = (level) => {
    setLevel(level);
  };
  const chooseStyle = `w-full  flex justify-start `;
  return (
    <div>
      <AlertDialog
       
        open={isOpen}
        onOpenChange={setIsOpen}
      >
        <AlertDialogContent className="w-full ">
          <AlertDialogHeader>
            <AlertDialogTitle>Choose Level</AlertDialogTitle>
          </AlertDialogHeader>
          <div onClick={()=>setIsOpen(false)} className="fixed font-bold cursor-pointer text-xl top-2 right-2">X</div>
          <RadioGroup
            className={`flex flex-col `}
            value={level}
            onValueChange={(value) => handleChange(value)}
          >
            <div className={chooseStyle}>
              <RadioGroupItem
                id={"beginner"}
                value={"beginner"}
              ></RadioGroupItem>
              <label className="ml-3 mb-3" htmlFor={"beginner"}>
                Begineger
              </label>
            </div>
            <div className={chooseStyle}>
              <RadioGroupItem id={"mid"} value={"mid"}></RadioGroupItem>
              <label className="ml-3 mb-3" htmlFor={"mid"}>
                Medium
              </label>
            </div>
            <div className={chooseStyle}>
              <RadioGroupItem
                id={"advanced"}
                value={"advanced"}
              ></RadioGroupItem>
              <label className="ml-3 mb-3" htmlFor={"advanced"}>
                Advanced
              </label>
            </div>
          </RadioGroup>
          <div className="flex justify-center">
            {" "}
            <button
              onClick={handleStartQuiz}
              style={{ backgroundColor: color }}
              className={`w-60 h-12  text-white rounded-full cursor-pointer`}
            >
              Start Quiz
            </button>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export default ChooseLevel;
