import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-lg px-8 py-4 flex justify-between items-center sticky top-0 z-50">
      {/* Logo / Name */}
      <div className="text-2xl font-extrabold text-gradient bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500">
        <Link href="/">Yashvi's Portfolio</Link>
      </div>

      {/* Navigation Links */}
      <div className="flex items-center space-x-8">
        <Link
          href="/"
          className="text-gray-700 font-medium hover:text-blue-500 transition-colors duration-300"
        >
          Home
        </Link>
        <Link
          href="/about"
          className="text-gray-700 font-medium hover:text-blue-500 transition-colors duration-300"
        >
          About
        </Link>
        <Link
          href="/skills"
          className="text-gray-700 font-medium hover:text-blue-500 transition-colors duration-300"
        >
          Skills
        </Link>
        <Link
          href="/projects"
          className="text-gray-700 font-medium hover:text-blue-500 transition-colors duration-300"
        >
          Projects
        </Link>
        <Link
          href="/contact"
          className="text-gray-700 font-medium hover:text-blue-500 transition-colors duration-300"
        >
          Contact
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;