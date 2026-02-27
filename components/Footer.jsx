// Footer.jsx
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="py-10 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white text-center rounded-t-3xl shadow-xl">
      <h3 className="text-xl font-bold mb-3">Let’s Connect!</h3>
      <div className="flex justify-center gap-6 mb-4">
        <Link
          href="https://github.com/your-github"
          className="px-4 py-2 bg-white text-blue-500 rounded-full font-semibold shadow hover:scale-105 transform transition duration-300"
        >
          GitHub
        </Link>
        <Link
          href="https://linkedin.com/in/your-linkedin"
          className="px-4 py-2 bg-white text-purple-500 rounded-full font-semibold shadow hover:scale-105 transform transition duration-300"
        >
          LinkedIn
        </Link>
        <Link
          href="mailto:your-email@example.com"
          className="px-4 py-2 bg-white text-pink-500 rounded-full font-semibold shadow hover:scale-105 transform transition duration-300"
        >
          Email
        </Link>
      </div>
      <p className="text-sm opacity-80">© 2026 Yashvi. All rights reserved.</p>
    </footer>
  );
};

export default Footer;