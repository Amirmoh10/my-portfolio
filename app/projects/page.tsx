import FolderIcon from "../components/FolderIcon";
import TopBar from "../components/TopBar";

export default function ProjectsPage() {
  return (
    <>
      <TopBar label="projects">
        <FolderIcon height={15} />
      </TopBar>
      <main className="mx-auto w-full max-w-[600px] px-6 pt-20 pb-20">
        <h1 className="mt-10 text-xl font-semibold">projects</h1>
      </main>
    </>
  );
}
