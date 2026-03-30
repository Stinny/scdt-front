function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 border-b border-gray-800 bg-gray-950/80 backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded bg-indigo-500 flex items-center justify-center">
          <span className="text-white text-xs font-bold">S</span>
        </div>
        <span className="text-white font-semibold text-sm">SCDT</span>
      </div>
      <div className="flex items-center gap-4">
        <a
          href="#features"
          className="text-gray-400 hover:text-white text-sm transition-colors"
        >
          Features
        </a>
        <a
          href="#chains"
          className="text-gray-400 hover:text-white text-sm transition-colors"
        >
          Chains
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
