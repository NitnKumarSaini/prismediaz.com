import Button from "@/components/ui/Button";

export const metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">404 Error</p>
      <h1 className="mt-3 font-serif text-4xl font-medium text-ink sm:text-5xl">
        This Frame Could Not Be Found
      </h1>
      <p className="mt-4 max-w-lg text-base text-ink-muted">
        The page you requested may have moved or been renamed. Explore our photography services, portfolio stories, or contact us directly.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button href="/" variant="primary">
          Return Home
        </Button>
        <Button href="/services/" variant="outline">
          Explore Services
        </Button>
        <Button href="/contact/" variant="outline">
          Contact Studio
        </Button>
      </div>
    </section>
  );
}
