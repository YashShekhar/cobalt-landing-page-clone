import Image from "next/image";
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import ImageSection from "./components/image-section";
import FinanceSection from "./components/finance-section";
import Everything from "./components/everything";

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-sky-950 to-zinc-950">
      <Navbar />
      <Hero />
      <ImageSection />
      <FinanceSection />
      <Everything />
    </div>
  );
}
