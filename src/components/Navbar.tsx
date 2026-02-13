const Navbar = () => {
  return (
    <nav className="fixed w-full z-50 bg-surface-light/95 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center h-20">
          <div className="shrink-0 flex items-center gap-2">
            <span className="font-display font-bold text-xl text-text-heading tracking-tight">
              iMROS
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
