import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b border-border bg-background sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 hover:opacity-80 transition"
        >
          <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">
              FL
            </span>
          </div>
          <span className="font-semibold text-foreground">Flex Living</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <a href="/" className="text-foreground hover:text-primary transition">
            Property
          </a>
          <a href="/" className="text-foreground hover:text-primary transition">
            Dashboard
          </a>
          <a href="#" className="text-foreground hover:text-primary transition">
            About Us
          </a>
          <a href="#" className="text-foreground hover:text-primary transition">
            Contact Us
          </a>
        </nav>
      </div>
    </header>
  );
}
