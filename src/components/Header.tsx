export default function Header() {
  return (
    <header className="border-b border-divider bg-dark-900/80 backdrop-blur-sm sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-black tracking-[0.22em] text-white uppercase">
            The Artisan Kiln
          </h1>
          <p className="text-[11px] text-muted tracking-widest uppercase mt-0.5">
            Premium Handcrafted Ceramic Tiles
          </p>
        </div>
        <nav className="hidden sm:flex items-center gap-6 text-sm text-muted">
          <a href="#" className="hover:text-white transition-colors">Collections</a>
          <a href="#" className="hover:text-white transition-colors">About</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </nav>
      </div>
    </header>
  );
}
