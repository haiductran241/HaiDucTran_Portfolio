import { projects } from "@/data";
import React from "react";
import { PinContainer } from "./ui/3d-pin";
import { transform } from "next/dist/build/swc/generated-native";
import { FaLocationArrow } from "react-icons/fa6";

const RecentProjects = () => {
  return (
    <div className="relative flex w-full items-center justify-center py-20">
      <div className="max-w-[89vw] md:max-w-2xl xl:max-w-7xl flex flex-col items-center justify-center">
        <h1
          className="text-center font-bold text-3xl leading-snug tracking-wide"
          id="projects"
        >
          A small collection of {""}
          <span className="text-purple-400"> recent projects</span>
        </h1>

        <div className="grid grid-cols-1 xl:grid-cols-2 items-center justify-center gap-x-16 gap-y-8 mt-10 p-4">
          {projects.map(({ id, title, des, img, iconLists, link }) => (
            <div
              key={id}
              className="sm:h-164 h-128 lg:min-h-130 flex items-center justify-center sm:w-[570px] w-[80vw]"
            >
              <PinContainer title={link} href={link}>
                <div className="relative flex items-center justify-center sm:w-[570px] w-[80vw] overflow-hidden sm:h-[40vh] h-[30vh] mb-10">
                  <div className="relative w-full h-full overflow-hidden lg:rounded-3xl bg-[#13162d]">
                    <img src="/bg.png" alt="bg-img" />
                  </div>
                  <img
                    src={img}
                    alt={title}
                    className="z-10 absolute bottom-0"
                  />
                </div>

                <div>
                  <h1 className=" font-bold lg:text-2xl md:text-xl sm:text-base line-clamp-1">
                    {title}
                  </h1>
                  <p className="lg:text-xl lg:text-normal font-light text-sm line-clamp-2">
                    {des}
                  </p>
                  <div className="flex items-center justify-between mt-7 mb-3">
                    <div className="flex items-center">
                      {iconLists.map((icon, index) => (
                        <div
                          key={icon}
                          className="border border-white/20 rounded-full bg-black lg:w-10 lg:h-10 w-8 h-8 flex justify-center items-center"
                          style={{
                            transform: `translateX(-${5 * index * 2}px)`,
                          }}
                        >
                          <img src={icon} alt={icon} className="p-2" />
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-center items-center">
                      <p className="flex lg:tex-xl md:tex-xs text-sm text-purple-300">
                        Checklive
                      </p>
                      <FaLocationArrow className="ms-3" color="#CBACF9" />
                    </div>
                  </div>
                </div>
              </PinContainer>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecentProjects;
