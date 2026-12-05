import Link from "next/link";
import LinkButton from "@/components/LinkButton";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-6xl font-black text-[#7c3aed] sm:text-8xl">404</h1>
      <h2 className="mt-4 text-2xl font-bold text-[#1e0a3c]">Page Not Found</h2>
      <p className="mt-3 max-w-md text-sm text-[#4c1d95]/70">
        The page you are looking for doesn&apos;t exist or may have been moved.
      </p>
      <div className="mt-8">
        <LinkButton href="/" className="btn-primary px-6 py-2.5 text-sm">
          Back to Home
        </LinkButton>
      </div>
      <Link
        href="/tickets"
        className="mt-4 text-sm font-medium text-[#4c1d95] underline underline-offset-4 hover:opacity-80"
      >
        Browse Tickets 🎟️
      </Link>
    </div>
  );
}
