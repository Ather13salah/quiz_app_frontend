import React from 'react'

function DisplayButtons({currentQuestion,color,handleChange,submit}) {
  return (
    <div className="w-1/2 flex justify-center">
        {currentQuestion + 1 === 10 ? (
          <button
            onClick={submit}
            style={{ backgroundColor: color }}
            className={`mt-2 w-60 h-12 rounded-full text-2xl text-white cursor-pointer`}
            type="submit"
          >
            Submit
          </button>
        ) : (
          <div>
            <button
              onClick={() => handleChange("next")}
              style={{ backgroundColor: color }}
              className={`mt-2 mr-1.5 w-52 h-12 rounded-full text-2xl text-white cursor-pointer`}
            >
              Next Question
            </button>
            {currentQuestion > 0 && (
              <button
                onClick={() => handleChange("prev")}
                style={{ backgroundColor: color }}
                className={`mt-2 w-60 h-12 rounded-full text-2xl text-white cursor-pointer`}
              >
                Previous Question
              </button>
            )}
          </div>
        )}
      </div>
  )
}

export default DisplayButtons
