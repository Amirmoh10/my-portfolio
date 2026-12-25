export default function FolderIcon({ height = 60 }: { height?: number }) {
  return (
    <svg
      width={height * (80 / 60)}
      height={height}
      viewBox="0 0 80 60"
      aria-hidden="true"
    >
      <path
        d="M0 6a6 6 0 0 1 6-6H34c3 0 5 1 7 2.5l2 1.5c2 1.5 4 2.5 7 2.5H74a6 6 0 0 1 6 6V54H0Z"
        className="fill-sky-600"
      />
      <rect y="13" width="80" height="47" rx="6" className="fill-sky-500" />
    </svg>
  );
}
