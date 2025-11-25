import React from "react";
import { Spotlight } from "./ui/spotlight";
import { cn } from "@/lib/utils";
import { TextGenerateEffect } from "./ui/text-generate-effect";
import MagicButton from "./ui/MagicButton";
import { MdPersonSearch } from "react-icons/md";
const Hero = () => {
  // Hàm xử lý khi bấm nút
  const scrollToAbout = () => {
    // Tìm phần tử có id="about" (ví dụ ở file Grid.tsx bạn đã có <section id="about">)
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    } else {
      // Fallback nếu không tìm thấy (ví dụ chuyển trang)
      window.location.href = "#about";
    }
  };
  return (
    <div className="pb-20 pt-36">
      <div>
        <Spotlight
          className="-top-40 -left-10 md:-left-32 
        md:-top-20 h-screen"
          fill="white"
        />
        <Spotlight
          className="top-0 left-full h-[80vh] w-[50vw]"
          fill="purple"
        />
        <Spotlight className="top-28 left-80 h-[80vh] w-[50vw]" fill="blue" />
      </div>

      <div
        className={cn(
          "absolute inset-0",
          "bg-size-[40px_40px]",
          "bg-[linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:bg-[linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]"
        )}
      />

      <div className="relative flex h-100 w-full items-center justify-center">
        <div className="flex justify-center relative z-10 ">
          <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center">
            <h2 className="uppercase tracking-widest text-xs text-center text-blue-100 max-w-80">
              LOGIC MEETS INTUITION
            </h2>

            <TextGenerateEffect
              className="flex justify-center text-center text-3xl md:text-4xl lg:text-5xl"
              words={
                "I FIND THE STORY IN THE DATA AND THE SOLUTION IN THE CHAOS"
              }
            />

            <p className="text-center md:tracking-wider mb-4 text-sm md:text-lg lg:text-2xl mt-0.5">
              Hi, I'm Hải. An analyst translating business needs into clear,
              actionable solutions.{" "}
            </p>

            <MagicButton
              title="Show my work"
              icon={<MdPersonSearch />}
              position="right"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
