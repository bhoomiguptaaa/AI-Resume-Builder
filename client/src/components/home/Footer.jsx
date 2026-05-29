import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      <footer className="flex flex-wrap justify-center lg:justify-between overflow-hidden gap-10 md:gap-20 py-16 px-6 md:px-16 lg:px-24 xl:px-32 text-[13px] text-gray-500 bg-linear-to-r from-white via-green-200/60 to-white mt-40">
        
        <div className="flex flex-wrap items-start gap-10 md:gap-[60px] xl:gap-[100px]">

          <Link to="/">
            <img src="/logo.svg" alt="logo" className="h-11 w-auto" />
          </Link>

          <div>
            <p className="text-slate-800 font-semibold">Product</p>
            <ul className="mt-2 space-y-2">
              <li>
                <Link to="/" className="hover:text-green-600 transition">
                  Home
                </Link>
              </li>
              <li>
                <a href="#features" className="hover:text-green-600 transition">
                  Features
                </a>
              </li>
              <li>
                <Link to="/app" className="hover:text-green-600 transition">
                  Get Started
                </Link>
              </li>
              <li>
                <Link to="/app?state=register" className="hover:text-green-600 transition">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-slate-800 font-semibold">Developer</p>
            <ul className="mt-2 space-y-2">
              <li>
                <a
                  href="https://github.com/bhoomiguptaaa/AI-Resume-Builder"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-green-600 transition"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="www.linkedin.com/in/bhoomi-gupta-7b5bb5343" 
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-green-600 transition"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="flex flex-col max-md:items-center max-md:text-center gap-2 items-end">
          <p className="max-w-60">
            Build a professional, ATS-friendly resume in minutes — powered by AI.
          </p>

          <div className="flex items-center gap-4 mt-3">

            <a
              href="https://github.com/bhoomiguptaaa"
              target="_blank"
              rel="noreferrer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5 hover:text-green-500 transition"
                aria-hidden="true"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S9 17.44 9 18v4"></path>
                <path d="M9 18c-4.51 2-5-2-7-2"></path>
              </svg>
            </a>

            <a
              href="www.linkedin.com/in/bhoomi-gupta-7b5bb5343"
              target="_blank"
              rel="noreferrer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-linkedin size-5 hover:text-green-500 transition"
                aria-hidden="true"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect width="4" height="12" x="2" y="9"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>

          </div>

          <p className="mt-3 text-center">© 2025 Resume Builder · Built by Bhoomi Gupta</p>
        </div>

      </footer>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap');
          * { font-family: 'Poppins', sans-serif; }
        `}
      </style>
    </>
  );
};

export default Footer;