function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 ">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Logo */}
          <h2 className="text-lg font-bold text-white">
            EventHub
          </h2>

          {/* Links */}
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-white transition">Privacy</a>
            <a href="#" className="hover:text-white transition">Terms</a>
            <a href="#" className="hover:text-white transition">Contact</a>
          </div>

        </div>

        <div className="text-center text-xs text-gray-500 mt-6">
          © {new Date().getFullYear()} EventHub. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;