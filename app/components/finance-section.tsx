import React from "react";

const FinanceSection = () => {
  return (
    <div className="grid grid-cols-2 text-neutral-100 m-40 p-20">
      <div className="selection:bg-cyan-500 selection:text-black text-6xl leading-tight font-bold max-w-3xl bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-600">
        Who said finance has to be boring?
      </div>
      <div className="text-2xl">
        <span className="text-neutral-600">
          With Cobalt, managing your business finances is effortless,
          empowering, and anything but boring. Our intuitive platform brings
          clarity to your cash flow, simplifies your financial decision-making,
          and puts the power of advanced financial management right at your
          fingertips.
        </span>{" "}
        Say no to spreadsheets and tools designed in the 80s.
      </div>
    </div>
  );
};

export default FinanceSection;
