const Footer = () => {
  return (
    <footer className="bg-background-light pt-12 pb-8 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-bold">
            i
          </div>
          <span className="font-display font-bold text-xl text-text-heading">
            iMROS
          </span>
        </div>
        <div className="flex flex-col gap-2 mb-8 text-sm text-gray-500 items-center">
          <div className="flex items-center gap-2">
            <span className="material-icons text-base">Phone:</span>
            <span>+639235086529</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-icons text-base">Email:</span>
            <span>sales.imros@gmail.com</span>
          </div>
        </div>
        <div className="border-t border-gray-200 pt-8 w-full flex justify-center text-center">
          <p className="text-xs text-gray-400">
            © 2026 iMROS Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
