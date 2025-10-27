export default function Footer() {
  return (
    <footer className="border-t border-border bg-background mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">
                  FL
                </span>
              </div>
              <span className="font-semibold text-foreground">Flex Living</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Premium furnished apartments for flexible living.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary transition"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary transition"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary transition"
                >
                  Blog
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary transition"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary transition"
                >
                  Terms and conditions
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground">
          <p>&copy; 2025 Flex Living. All rights reserved.</p>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <a
              href="tel:+447223756646"
              className="hover:text-primary transition"
            >
              +44 7223 756646
            </a>
            <a
              href="mailto:info@theflexliving.com"
              className="hover:text-primary transition"
            >
              info@theflexliving.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
