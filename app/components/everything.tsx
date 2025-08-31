import React from "react";

const Everything = () => {
  return (
    <div className="text-white">
      <div className="grid grid-rows-3 p-4">
        <div className="flex flex-col items-start mx-15">
          <div className="selection:bg-cyan-500 selection:text-black text-4xl items-start leading-tight font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-600">
            <div>Everything you need.</div>
            <div>Nothing you don’t</div>
          </div>
          <div className="text-l">
            Financial management and visibility in one place. Experience a
            flexible toolkit that makes every task feel like a breeze.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Everything;
