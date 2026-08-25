import Link from "next/link";
import SearchBar from "./SearchBar";

const CATEGORY_LINKS = [
  { label: "Electronics", slug: "electronics" },
  { label: "Home & Kitchen", slug: "home-kitchen" },
  { label: "Fashion", slug: "fashion" },
  { label: "Beauty", slug: "beauty" },
  { label: "Fitness", slug: "fitness" }
];

export default function Navbar({ siteName }: { siteName: string }) {
  return (
    <header className="border-b border-line bg-paper sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center gap-6 h-16">
          <Link href="/" className="font-display italic text-2xl font-semibold tracking-tight shrink-0">
            {siteName}
          </Link>
          <div className="flex-1 max-w-xl">
            <SearchBar />
          </div>
          <Link
            href="/#deals"
            className="hidden sm:inline text-sm font-semibold text-signalDark shrink-0"
          >
            Today's deals
          </Link>
        </div>
        <nav className="flex gap-5 overflow-x-auto pb-3 text-sm text-ink/80">
          {CATEGORY_LINKS.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="whitespace-nowrap hover:text-ink hover:underline underline-offset-4"
            >
              {c.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
