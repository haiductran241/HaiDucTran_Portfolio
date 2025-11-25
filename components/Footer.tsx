import React from "react";
import MagicButton from "./ui/MagicButton";
import { FaLocationArrow } from "react-icons/fa6";
import { socialMedia } from "@/data";
import { profile } from "console";

const Footer = () => {
  return (
    <footer
      className="w-full mb-[100px] text-center font-bold text-3xl leading-snug tracking-wide relative flex-col"
      id="contact"
    >
      <div className="flex flex-col items-center">
        <h1 className="lg:max-w-[45vw]">
          Ready to take <span className="text-purple-400">your</span> digital
          presence to the next level?
        </h1>
        <p className="text-amber-50 md:mt-10 my-5 text-lg font-extralight">
          Reach out to me today and let's discuss how i can help you achieve
          your goal
        </p>
        <a href="mailto:haiductran241@gmail.com">
          <MagicButton
            title="Let's get in touch"
            icon={<FaLocationArrow />}
            position="right"
          />
        </a>
      </div>
      <div className="flex mt-16 md:flex-row flex-col justify-between items-center">
        <p className="md:text-base text-sm md:font-normal font-light">
          {" "}
          Copyright © 2025 Hai Duc Tran{" "}
        </p>
        <div className="flex items-center md;gap-3 lg:gap-6">
          {socialMedia.map((profile) => (
            <div
              key={profile.id}
              className="w-10 h-10 gap-x-3 sm:gap-5 cursor-pointer flex justify-center items-center backdrop-filter backdrop-blur-lg saturate-180 bg-opacity-75 bg-black rounded-lg border border-gray-500"
            >
              <img src={profile.img} alt="icon" width={20} height={20} />
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
