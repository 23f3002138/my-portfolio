export default function Footer() {
  return (
    <footer className="border-t border-line px-5 py-8 text-xs font-mono text-muted">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <span>© {new Date().getFullYear()} Yaswanth Vaddi</span>
        <a href="#top" className="hover:text-accent transition-colors">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
