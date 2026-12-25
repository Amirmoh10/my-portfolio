import FileIcon from "./components/FileIcon";
import FolderIcon from "./components/FolderIcon";
import HomeItem from "./components/HomeItem";
import { handle } from "./profile";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-12 p-6">
      <div className="flex flex-col items-center gap-3">
        <div className="size-16 rounded-2xl bg-white/20" />
        <h1 className="text-xl tracking-[0.02em] text-white/60">{handle}</h1>
      </div>

      <ul className="grid w-full max-w-[536px] grid-cols-[repeat(auto-fit,122px)] justify-center gap-4">
        <HomeItem href="/projects" label="projects">
          <FolderIcon />
        </HomeItem>
        <HomeItem href="/me" label="me.md">
          <FileIcon />
        </HomeItem>
      </ul>
    </main>
  );
}
