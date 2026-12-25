import Link from "next/link";
import { handle } from "../profile";

type TopBarProps = {
  label: string;
  children: React.ReactNode;
};

export default function TopBar({ label, children }: TopBarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-[52px] items-center gap-3 bg-[#121212] px-4">
      <Link
        href="/"
        aria-label={`${handle}, back to Home`}
        className="-ml-2.5 flex items-center gap-2.5 rounded-lg px-2.5 py-1 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-orange-500"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 4L6 10L12 16"
            stroke="white"
            strokeOpacity="0.6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="size-7 rounded-[7px] bg-white/20" />
        <span className="text-lg tracking-[0.02em] text-white/60">
          {handle}
        </span>
      </Link>

      <span aria-hidden="true" className="text-lg text-white/25">
        /
      </span>

      <div className="flex items-center gap-2">
        {children}
        <span className="font-medium text-white/80">{label}</span>
      </div>
    </header>
  );
}
