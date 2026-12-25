import FileIcon from "../components/FileIcon";
import TopBar from "../components/TopBar";

export default function MePage() {
  return (
    <>
      <TopBar label="me.md">
        <FileIcon height={22} />
      </TopBar>
      <main className="mx-auto w-full max-w-[600px] px-6 pt-20 pb-20">
        <div className="mx-auto size-24 rounded-full border-[3px] border-white/20 bg-white/20" />
        <h1 className="mt-10 text-xl font-semibold">me.md</h1>
      </main>
    </>
  );
}
