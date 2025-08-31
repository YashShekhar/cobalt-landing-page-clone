import React from "react";

const Hero = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <h1 className="selection:bg-cyan-500 selection:text-black text-7xl leading-tight font-bold max-w-3xl text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-600">
        Unleash the power of intuitive finance
      </h1>
      <p className="mt-6 mx-auto px-70 selection:bg-cyan-500 selection:text-black text-3xl font-medium text-zinc-400 text-center">
        Say goodbye to the outdated financial tools. Every small business owner,
        regardless of the background, can now manage their business like a pro.
        Simple. Intuitive. And never boring.
      </p>
      <div className="mt-10 border-1 rounded-full transition-normal duration-200 px-4 py-1.5 bg-neutral-900 text-zinc-400 hover:text-zinc-100 cursor-pointer hover:shadow-glow">
        Join the waitlist
      </div>
      <div className="mt-4 flex flex-col justify-center items-center group group-hover">
        <div className="text-sm/6 text-zinc-400 duration-300 group-hover:text-zinc-100">
          Learn more
        </div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          className="lucide lucide-arrow-down text-zinc-400 duration-300 group-hover:translate-y-1.5 group-hover:text-zinc-100"
        >
          <path d="M12 5v14"></path>
          <path d="m19 12-7 7-7-7"></path>
        </svg>
      </div>
    </div>
  );
};

export default Hero;
