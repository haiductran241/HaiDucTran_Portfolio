"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export const StickyScroll = ({
  content,
  contentClassName,
}: {
  content: {
    title: string;
    description: string;
    content?: React.ReactNode | any;
  }[];
  contentClassName?: string;
}) => {
  const [activeCard, setActiveCard] = React.useState(0);

  // Ref này gắn vào thẻ CHA TO NHẤT (nơi sinh ra thanh cuộn)
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Lấy tất cả các thẻ text bên trong để theo dõi
    const elements = container.querySelectorAll(".scroll-element");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            setActiveCard(index);
          }
        });
      },
      {
        root: container, // Tính toán dựa trên khung cuộn chính
        // Vùng kích hoạt: Cách đỉnh 100px và cách đáy 40%.
        // Nghĩa là thẻ text chui vào giữa màn hình mới kích hoạt.
        rootMargin: "-100px 0px -40% 0px",
        threshold: 0.1,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [content]);

  const backgroundColors = ["#0f172a", "#000000", "#171717"];
  const linearGradients = [
    "linear-gradient(to bottom right, #06b6d4, #10b981)",
    "linear-gradient(to bottom right, #ec4899, #6366f1)",
    "linear-gradient(to bottom right, #f97316, #eab308)",
  ];

  const [backgroundGradient, setBackgroundGradient] = useState(
    linearGradients[0]
  );

  useEffect(() => {
    setBackgroundGradient(linearGradients[activeCard % linearGradients.length]);
  }, [activeCard]);

  return (
    <motion.div
      animate={{
        backgroundColor: backgroundColors[activeCard % backgroundColors.length],
      }}
      ref={containerRef}
      // --- CẤU HÌNH THANH CUỘN & LAYOUT ---
      // 1. overflow-y-auto: Đặt ở đây để thanh cuộn nằm sát mép phải và full chiều cao.
      // 2. flex-col-reverse: Mobile (Text dưới, Ảnh trên).
      // 3. lg:flex-row: Desktop (Text Trái, Ảnh Phải) -> LƯU Ý: Lần này ta không dùng reverse cho desktop
      //    để dễ kiểm soát thanh cuộn, ta sẽ đổi thứ tự HTML bên dưới.
      className="relative flex h-140 w-full flex-col lg:flex-row overflow-y-auto rounded-md p-0 lg:p-10"
    >
      {/* --- PHẦN 1: TEXT CONTENT (Bên Trái Desktop) --- */}
      <div className="div relative flex items-start px-4 lg:px-0 w-full lg:w-[60%]">
        <div className="w-full">
          {content.map((item, index) => (
            <div
              key={item.title + index}
              data-index={index}
              className="scroll-element mb-20 mt-10 lg:my-20"
            >
              <motion.h2
                initial={{ opacity: 0 }}
                animate={{
                  opacity: activeCard === index ? 1 : 0.3,
                }}
                className="text-2xl font-bold text-slate-100"
              >
                {item.title}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{
                  opacity: activeCard === index ? 1 : 0.3,
                }}
                className="mt-6 lg:mt-10 text-base lg:text-xl font-light text-slate-300"
              >
                {item.description}
              </motion.p>
            </div>
          ))}

          {/* Spacer cuối cùng */}
          <div className="h-80" />
        </div>
      </div>

      {/* --- PHẦN 2: GRADIENT BOX (Bên Phải Desktop) --- */}
      {/* Ta dùng order-first cho Mobile để nó nhảy lên đầu, còn Desktop giữ nguyên */}
      <div
        className={cn(
          // Mobile: order-first (nhảy lên đầu), sticky top-0 (dính đỉnh), w-full
          // Desktop: order-none (về bên phải), sticky top-10, w-[30%]
          "order-first lg:order-0 sticky top-0 z-50 block shrink-0 overflow-hidden bg-[#0f172a]",
          "w-full h-60 rounded-none mb-10", // Mobile style
          "lg:w-[30%] lg:h-80 lg:rounded-md lg:top-10 lg:ml-10 lg:mb-0", // Desktop style
          contentClassName
        )}
      >
        <div
          className="w-full h-full transition-colors duration-500"
          style={{ background: backgroundGradient }}
        >
          {content[activeCard].content ?? null}
        </div>
      </div>
    </motion.div>
  );
};
