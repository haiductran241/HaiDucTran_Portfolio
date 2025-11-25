"use client";
import React from "react";
import { CanvasRevealEffect } from "./ui/canvas-reveal-effect";
import { AnimatePresence, motion } from "framer-motion";

const Approach = () => {
  return (
    <section className="py-10 w-full">
      <h1
        className="text-center font-bold text-3xl leading-snug tracking-wide relative flex-col"
        id="approaches"
      >
        My <span className="text-purple-400"> APPROACH</span>
      </h1>
      <div className="py-20 flex flex-col lg:flex-row items-center justify-center w-full gap-4 mx-auto px-8">
        <Card
          title="Planning & Strategy"
          icon={<AceternityIcon order="Phase 1" />}
          description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iste eum recusandae pariatur ipsa nulla? Impedit exercitationem sit similique! Cum provident natus non delectus ipsum, sit quia quos animi eum dolorem."
        >
          <CanvasRevealEffect
            animationSpeed={5.1}
            containerClassName="bg-emerald-900"
          />
        </Card>
        <Card
          title="Development & Progress Update"
          icon={<AceternityIcon order="Phase 2" />}
          description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iste eum recusandae pariatur ipsa nulla? Impedit exercitationem sit similique! Cum provident natus non delectus ipsum, sit quia quos animi eum dolorem."
        >
          <CanvasRevealEffect
            animationSpeed={5.1}
            containerClassName="bg-black"
            colors={[
              [245, 68, 17],
              [245, 0, 11],
            ]}
          />
        </Card>
        <Card
          title="Development & Launch"
          icon={<AceternityIcon order="Phase 3" />}
          description="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iste eum recusandae pariatur ipsa nulla? Impedit exercitationem sit similique! Cum provident natus non delectus ipsum, sit quia quos animi eum dolorem."
        >
          <CanvasRevealEffect
            animationSpeed={3}
            containerClassName="bg-sky-600"
            colors={[[125, 211, 252]]}
          />
        </Card>
      </div>
    </section>
  );
};

export default Approach;

const Card = ({
  title,
  icon,
  children,
  description,
}: {
  title: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
  description: string;
}) => {
  const [hovered, setHovered] = React.useState(false);

  return (
    <div
      // GIỮ NGUYÊN CHỨC NĂNG GỐC CHO MÁY TÍNH
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      // THÊM CHỨC NĂNG CLICK CHO ĐIỆN THOẠI
      // (Nếu bấm vào -> đảo ngược trạng thái: Đang tắt thành bật, đang bật thành tắt)
      onClick={() => setHovered(!hovered)}
      className="border border-black/20 group/canvas-card flex items-center justify-center dark:border-white/20 max-w-sm w-full mx-auto p-4 relative h-120"
    >
      <Icon className="absolute h-6 w-6 -top-3 -left-3 dark:text-white text-black" />
      <Icon className="absolute h-6 w-6 -bottom-3 -left-3 dark:text-white text-black" />
      <Icon className="absolute h-6 w-6 -top-3 -right-3 dark:text-white text-black" />
      <Icon className="absolute h-6 w-6 -bottom-3 -right-3 dark:text-white text-black" />

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full w-full absolute inset-0"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20">
        {/* ICON Ở GIỮA */}
        <div
          className={`text-center w-full mx-auto flex items-center justify-center transition duration-200 absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]
          ${
            // Logic: Nếu hovered (bằng chuột HOẶC click) thì ẩn đi. Nếu không thì hiện.
            hovered ? "opacity-0 -translate-y-4" : "opacity-100"
          }`}
        >
          {icon}
        </div>

        {/* TIÊU ĐỀ (TITLE) */}
        <h2
          className={`text-center text-3xl dark:text-white relative z-10 text-black mt-4 font-bold transition duration-200
          ${
            // Logic: Nếu hovered thì hiện lên và đổi màu trắng. Không thì ẩn.
            hovered ? "opacity-100 text-white -translate-y-2" : "opacity-0"
          }`}
        >
          {title}
        </h2>

        {/* MÔ TẢ (DESCRIPTION) */}
        <h2
          className={`text-sm text-center dark:text-white relative z-10 mt-4 font-bold transition duration-200
          ${
            // Logic: Tương tự title
            hovered ? "opacity-100 -translate-y-2" : "opacity-0"
          }`}
          style={{ color: "#e4ecff" }}
        >
          {description}
        </h2>
      </div>
    </div>
  );
};

const AceternityIcon = ({ order }: { order: string }) => {
  return (
    <div>
      <button className="relative inline-flex h-12 overflow-hidden rounded-full p-px focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50">
        <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
        <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 text-white backdrop-blur-3xl text-2xl font-bold px-5 py-2">
          {order}
        </span>
      </button>
    </div>
  );
};

export const Icon = ({ className, ...rest }: any) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className={className}
      {...rest}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
    </svg>
  );
};
