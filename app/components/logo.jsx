import React from 'react'

function Logo() {
  return (
    <div className="w-1/2 flex flex-col justify-center items-center">
      <img
        src="/logo.png"
        alt="logo"
        className="w-[400px] max-w-[80%]"
        loading="lazy"
      />
      <strong className="mt-8 text-black text-2xl font-bold text-center">
        Take a Quiz be more creative <br /> in your work
      </strong>
    </div>
  )
}

export default Logo
