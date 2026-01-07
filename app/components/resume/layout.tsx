import Link from "next/link";
import { ReactNode } from "react";

export default function ResumeLayout({ children }: { children: ReactNode }) {
  return (
            <div className="min-h-screen w-full px-50">
            <h1 className="text-4xl font-bold mb-6">Why Hire Me ?</h1>
            <p>I have skills in frontend and backend</p>
    <div className="min-h-screen w-full py-20 text-white bg-[#0F1115] flex gap-16">
      {/* LEFT SIDE – TABS */}
      <div className="w-1/4 flex flex-col gap-4">
        <Link href="/resume">
          <button className="w-full bg-[#1C1F25] text-gray-300 py-3 px-4 rounded-md hover:bg-[#23262C] transition">
            Experience
          </button>
        </Link>

        <Link href="/resume/education">
          <button className="w-full bg-[#1C1F25] text-gray-300 py-3 px-4 rounded-md hover:bg-[#23262C] transition">
            Education
          </button>
        </Link>

        <Link href="/resume/skills">
          <button className="w-full bg-[#1C1F25] text-gray-300 py-3 px-4 rounded-md hover:bg-[#23262C] transition">
            Skills
          </button>
        </Link>
      </div>

      <div className="w-3/4">
        {children}
      </div>
    </div>
    </div>
  );
}
