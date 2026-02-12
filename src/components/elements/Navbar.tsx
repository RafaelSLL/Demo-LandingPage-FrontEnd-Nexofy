import Container from "../shared/Container"
import logo from '../../assets/icon.png'
import NavItem from "../shared/NavItem"
import BtnLink from "../shared/BtnLink"
import { useThemeStore } from "../../store/ThemeStore"
import { useEffect } from "react"

const Navbar = () => {

  const navItems = [
    {href: "#", text: "Home"},
    {href: "#services", text: "Services"},
    {href: "#about-us", text: "About Us"},
    {href: "#features", text: "Features"}
  ]

  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);

    // garante que o HTML sempre reflita o tema do Zustand (evita “lua preta no dark”)
    useEffect(() => {
      document.documentElement.classList.toggle("dark", theme === "dark");
    }, [theme]);

  return (
    <header className="absolute inset-x-0 top-0 z-50 py-6">
      <Container>
        <nav className="w-full flex justify-between gap-6 relative">
          {/* LOGO */}
          <div className="min-w-max inline-flex relative">
            <a href="/" className="relative flex items-center gap-3">
              <img src={logo} alt="landing logo" className="w-10 h-10"/>
              <div className="inline-flex text-lg font-semibold text-heading-1">
                Landing
              </div>
            </a>
          </div>

          {/* MENU */}
          <div className="flex flex-col lg:flex-row w-full lg:justify-between 
                          lg:items-center absolute top-full left-0 lg:static lg:top-0
                          bg-body lg:bg-transparent border-x border-x-box-border lg:border-x-0 lg:h-auto
                          h-0 overflow-hidden"
          >
            <ul className="border-t border-box-border lg:border-t-0 px-6 lg:px-0 
                           pt-6 lg:pt-0 flex flex-col lg:flex-row gap-y-4 gap-x-3
                           text-lg text-heading-2 w-full lg:justify-center lg:items-center">
              {navItems.map((item, key) => (
                <NavItem href={item.href} text={item.text} key={key} />
              ))}
            </ul>
            <div className="lg:min-w-max flex items-center sm:w-max w-full 
                            pb-6 lg:pb-0 border-b border-box-border lg:border-0
                            px-6 lg:px-0"
            >
              <BtnLink text="Get Started" href="#cta" className=""/>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="min-w-max flex items-center gap-x-3">
          <button
            onClick={toggleTheme}
            type="button"
            aria-label="Alternar tema"
            className="outline-hidden flex items-center justify-center
                       rounded-full p-2 lg:p-3 border border-box-border
                       cursor-pointer bg-box-bg hover:opacity-90 transition"
          >
             <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.8"
                className="w-6 h-6"
              >
                {theme === "dark" ? (
                  // LUA (dark)
                  <path
                    className="stroke-white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.752 15.002A9.718 9.718 0 0 1 12.002 21c-5.385 0-9.75-4.365-9.75-9.75 0-4.09 2.515-7.593 6.093-9.05a.75.75 0 0 1 .98.92A7.5 7.5 0 0 0 19.88 14.675a.75.75 0 0 1 .92.98 9.69 9.69 0 0 1 .952-.653Z"
                  />
                ) : (
                  // SOL (light)
                  <path
                    className="stroke-black"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636m12.728 0-1.591 1.591M18.364 18.364l-1.591-1.591M7.227 16.773l-1.591 1.591M12 6.75a5.25 5.25 0 1 0 0 10.5 5.25 5.25 0 0 0 0-10.5Z"
                  />
                )}
              </svg>
            </button>
          </div>
        </nav>
      </Container>
    </header>
  );
};

export default Navbar