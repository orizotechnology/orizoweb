import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-display text-8xl font-bold text-gradient">404</p>
      <h1 className="mt-4 font-display text-2xl font-semibold text-slate-900">
        This page drifted off the grid
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-500">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-3 font-semibold text-white transition-transform hover:scale-105"
        style={{ boxShadow: "0 4px 16px rgba(249,115,22,0.35)" }}
      >
        Back to Home
      </Link>
    </section>
  );
}
