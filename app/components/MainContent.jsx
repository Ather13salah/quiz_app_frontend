"use client";
import { useState } from "react";
import ChooseLevel from "./ChooseLevel";
function MainContent() {
  const categories = [
    "Python",
    "Java Script",
    "Web Development",
    "Ux design",
    "SEO optimize",
  ];
  const colors = ["#8A2BE2", "#00BFFF", "#FF4C68", "#FF6F61", "#2ECC71"];
  const [isOpen, setIsOpen] = useState(false);
  const [category, setCategory] = useState("");
  const [color, setColor] = useState("");
  const handleClick = (category,color) => {
    
    setIsOpen(true);
    setCategory(category);
    setColor(color);
  };
  return (
    <div className="w-full  h-full flex justify-center items-center pt-2 flex-col">
      <div className="mt-10 text-2xl text-center font-bold text-black">
        Choose one from categories below & see how many questions you can answer{" "}
        <br /> correctly out of 10 questions!
      </div>
      <div className="w-full flex  justify-center flex-row flex-wrap">
        {categories.map((category, i) => (
          <div
            onClick={() => handleClick(category, colors[i])}
            style={{ backgroundColor: colors[i] }}
            className={`w-30 h-24  mt-5 mr-5  flex justify-center items-center text-white rounded-xl transition transform cursor-pointer hover:scale-110 duration-500 hover:shadow-xl`}
            key={i}
          >
            <h2
              className={`font-bold text-center ${
                category.length > 12 && "line-clamp-2"
              }`}
            >
              {category}
            </h2>
          </div>
        ))}
      </div>
      {isOpen && (
        <ChooseLevel
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          color={color}
          category={category}
        />
      )}
    </div>
  );
}

export default MainContent;
