import Link from "next/link";

export function Logo({ variant = "light" }: { variant?: "light" | "dark" }) {
  const textClass = variant === "dark" ? "logo-text logo-text-dark" : "logo-text";
  return (
    <Link href="/" className="logo" aria-label="Mission Bay Park Conservancy home">
      <span className="logo-mark" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="28" height="28">
          <circle
            cx="24"
            cy="24"
            r="23"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            opacity="0.35"
          />
          <path
            d="M8 30 C12 26, 16 34, 20 28 C24 22, 28 32, 32 26 C36 20, 40 28, 44 24"
            stroke="currentColor"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M14 10 L14 22 M14 10 L20 14 L14 18"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className={textClass}>
        Mission Bay Park
        <br />
        Conservancy
      </span>
    </Link>
  );
}
