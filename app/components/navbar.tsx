import React from "react";
import { COBOLT_LOGO } from "./Icons";

const Navbar = () => {
  return (
    <header>
      <div className="relative flex justify-between mx-14 px-8 py-7 gap-3 items-center">
        <COBOLT_LOGO />
        <div className="text-white flex gap-3 items-center">
          <div className="cursor-pointer text-neutral-300 hover:text-neutral-100">
            Blog
          </div>
          <div className="border-1 rounded-full transition-normal duration-200 px-4 py-1.5 bg-neutral-900 text-zinc-400 hover:text-zinc-100 cursor-pointer hover:shadow-glow">
            Join the waitlist
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
