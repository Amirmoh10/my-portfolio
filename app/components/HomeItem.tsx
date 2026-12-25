import Link from "next/link";

type HomeItemProps = {
  href: string;
  label: string;
  children: React.ReactNode;
};

export default function HomeItem({ href, label, children }: HomeItemProps) {
  return (
    <li>
      <Link
        href={href}
        className="flex flex-col items-center gap-2 rounded-lg p-1.5 focus-visible:outline-2 focus-visible:outline-orange-500 hover:outline-2 hover:outline-orange-500 group"
      >
        <span className="flex h-[94px] w-[110px] items-center justify-center">
          {children}
        </span>
        <span className="text-xl font-medium text-white/80 group-hover:bg-orange-500 group-focus-visible:bg-orange-500 group-hover:text-[#121212] group-focus-visible:text-[#121212] px-1.5 py-0.5 rounded-md">
          {label}
        </span>
      </Link>
    </li>
  );
}
