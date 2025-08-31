import Image from "next/image";
import React from "react";

const ImageSection = () => {
  return (
    <div className="flex justify-center m-20 rounded-2xl">
      <Image
        className="overflow-hidden rounded-2xl"
        src="/image.webp"
        alt="image"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
        height={2490}
        width={4200}
      ></Image>
    </div>
  );
};

export default ImageSection;
