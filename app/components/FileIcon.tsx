export default function FileIcon({ height = 72 }: { height?: number }) {
  return (
    <svg
      width={height * 0.75}
      height={height}
      viewBox="0 0 54 72"
      aria-hidden="true"
    >
      <path
        d="M4 0H34L54 20V68a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4Z"
        fill="#dcdcdc"
      />
      <path d="M34 0V16a4 4 0 0 0 4 4H54Z" fill="#ffffff" />
    </svg>
  );
}
