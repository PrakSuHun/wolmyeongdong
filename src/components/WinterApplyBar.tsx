"use client";

import { useEffect, useState } from "react";

/** 모바일 하단 고정 "참가 신청하기" 버튼 — 신청서(#apply)가 화면에 보이면 숨긴다. */
export function WinterApplyBar({ label }: { label: string }) {
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById("apply");
    if (!target) return;
    const io = new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting), {
      rootMargin: "0px 0px -30% 0px",
    });
    io.observe(target);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 lg:hidden bg-gradient-to-t from-background via-background/95 to-transparent px-5 pt-6 pb-[max(1rem,env(safe-area-inset-bottom))] transition-all duration-300 ${
        formVisible ? "pointer-events-none translate-y-full opacity-0" : "opacity-100"
      }`}
    >
      <a
        href="#apply"
        className="mx-auto block max-w-md rounded-full bg-accent py-4 text-center text-base font-bold text-on-dark shadow-lg shadow-black/20 transition-colors hover:bg-accent-strong"
      >
        {label}
      </a>
    </div>
  );
}
