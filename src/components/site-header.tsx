"use client";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronDown, Menu, X, CircleUser, LogOut, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useAuth } from "@/contexts/AuthContext";
const logoUrl = "/mahjong-success-logo.png";

interface SiteHeaderProps {
  transparentOnScroll?: boolean;
}

const GAMES = [
  { label: "International Goulash", path: "/goulash" },
  { label: "American Mahjong",      path: "/american-mahjong" },
  { label: "Western Mahjong",       path: "/atf-mahjong" },
  { label: "Taiwanese Mahjong",     path: "/taiwan-mahjong" },
];

const POINTS_CALCULATOR_LINKS = [
  { label: "International Goulash Points Calculator", path: "/international-points-calculator" },
  { label: "Taiwanese Points Calculator",             path: "/points-calculator" },
];

const ABOUT_LINKS = [
  { label: "Why Mahjong Success?",                    path: "/why-mahjong-success" },
  { label: "Who We Teach?",                           path: "/who-we-teach" },
  { label: "What You Receive in the Training?",        path: "/what-you-receive" },
  { label: "What Makes a Mahjong Success Player Different?", path: "/players-different" },
];

const NAV_LINKS = [
  { label: "Home",               path: "/" },
  { label: "Playdays",           path: "/playdays" },
  { label: "Guided Games",       path: "/guided-games" },
  { label: "Mahjong Success Circle", path: "/community" },
  { label: "Mahjong Mania",      path: "/mahjong-mania" },
  { label: "The Thinking Table",       path: "/thinking-table" },
  { label: "Fastrack Bundles",         path: "/fast-track-bundles" },
  { label: "Premium Experiences",      path: "/premium-experiences" },
  { label: "Founder",                  path: "/founder" },
  { label: "Shop",                     path: "/shop" },
];

export default function SiteHeader({ transparentOnScroll = false }: SiteHeaderProps) {
  const router = useRouter();
  const navigate = (path: string) => router.push(path);
  const [isScrolled,  setIsScrolled]  = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);
  const [aboutOpen,   setAboutOpen]   = useState(false);
  const [gamesOpen,   setGamesOpen]   = useState(false);
  const [pointsOpen,  setPointsOpen]  = useState(false);
  const { user, logout } = useAuth();

  useEffect(() => {
    if (!transparentOnScroll) return;
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparentOnScroll]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  function go(path: string) {
    setMenuOpen(false);
    setAboutOpen(false);
    setGamesOpen(false);
    setPointsOpen(false);
    navigate(path);
  }

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 px-6 py-4 transition-all duration-300 ${
          transparentOnScroll && !isScrolled
            ? "bg-transparent"
            : "shadow-lg shadow-[#071F1B]/20"
        }`}
        style={{
          background:
            transparentOnScroll && !isScrolled
              ? "linear-gradient(180deg, rgba(7,31,27,0.72) 0%, rgba(7,31,27,0) 100%)"
              : "linear-gradient(135deg, #071F1B 0%, #0E3128 50%, #071F1B 100%)",
        }}
      >
        <div className="container mx-auto max-w-7xl flex items-center justify-between">

          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => go("/")}
            data-testid="link-home-logo"
          >
            <img src={logoUrl} alt="Mahjong Success" className="w-16 h-16 rounded object-cover" />
            <span className="font-serif font-bold text-xl tracking-tight text-[#F8F5EF]">Mahjong Success</span>
          </div>

          {/* Right side — always visible */}
          <div className="flex items-center gap-2">
            {/* Book a Session — hidden on small screens */}
            <Button
              className="hidden sm:inline-flex bg-[#891A1A] hover:bg-[#6E1515] text-white rounded-2xl px-6"
              data-testid="button-book-session-header"
              onClick={() => go("/book-session")}
            >
              Book a Session
            </Button>

            {/* Login with icon */}
            {user ? (
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                  <button
                    className="flex items-center gap-1.5 text-sm font-medium text-[#F8F5EF]/85 hover:text-[#E6CFA0] transition-colors px-3 py-2 rounded-lg hover:bg-white/10 outline-none"
                    data-testid="button-user-menu"
                  >
                    <CircleUser className="w-5 h-5" />
                    <span>{(user as any).firstName || (user as any).name || 'Profile'}</span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 bg-white border-stone-200">
                  {user.role === "ADMIN" && (
                    <DropdownMenuItem 
                      className="cursor-pointer hover:bg-stone-50"
                      onClick={() => go("/admin")}
                    >
                      <Settings className="w-4 h-4 mr-2 text-stone-500" /> Admin Panel
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem 
                    className="cursor-pointer text-red-600 hover:bg-red-50 hover:text-red-700 focus:text-red-700"
                    onClick={() => {
                      logout();
                      go("/");
                    }}
                  >
                    <LogOut className="w-4 h-4 mr-2" /> Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <button
                className="flex items-center gap-1.5 text-sm font-medium text-[#F8F5EF]/85 hover:text-[#E6CFA0] transition-colors px-3 py-2 rounded-lg hover:bg-white/10"
                onClick={() => go("/login")}
                data-testid="button-login-header"
              >
                <CircleUser className="w-5 h-5" />
                <span>Login</span>
              </button>
            )}

            {/* Hamburger — all screen sizes */}
            <button
              className="p-2 rounded-lg text-[#F8F5EF] hover:bg-white/10 transition-colors"
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Toggle menu"
              data-testid="button-hamburger"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Drawer — all screen sizes */}
      {menuOpen && (
        <div className="fixed inset-0 z-40">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-[#071F1B]/40 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />

          {/* Slide-in panel */}
          <div className="absolute top-0 right-0 bottom-0 w-72 bg-white shadow-2xl flex flex-col pt-[100px] pb-8 px-6 overflow-y-auto">
            <nav className="flex flex-col gap-1 flex-1">

              {/* Home */}
              <Link
                href="/"
                onClick={() => {
                  setMenuOpen(false);
                  setAboutOpen(false);
                  setGamesOpen(false);
                  setPointsOpen(false);
                }}
                className="text-left text-base font-medium text-[#071F1B] hover:text-[#891A1A] hover:bg-[#071F1B]/5 rounded-xl px-4 py-3 transition-colors block"
              >
                Home
              </Link>

              {/* About Mahjong accordion */}
              <div>
                <button
                  className="w-full flex items-center justify-between text-base font-medium text-[#071F1B] hover:text-[#891A1A] hover:bg-[#071F1B]/5 rounded-xl px-4 py-3 transition-colors"
                  onClick={() => setAboutOpen(o => !o)}
                  data-testid="link-nav-about"
                >
                  About Mahjong
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${aboutOpen ? "rotate-180" : ""}`} />
                </button>
                {aboutOpen && (
                  <div className="ml-4 mt-1 flex flex-col gap-0.5 border-l-2 border-[#D4AF6A]/40 pl-4">
                    <Link
                      href="/about-mahjong"
                      onClick={() => {
                        setMenuOpen(false);
                        setAboutOpen(false);
                        setGamesOpen(false);
                        setPointsOpen(false);
                      }}
                      className="text-left text-sm font-medium text-[#071F1B]/80 hover:text-[#891A1A] hover:bg-[#071F1B]/5 rounded-lg px-3 py-2.5 transition-colors block"
                    >
                      About Mahjong
                    </Link>
                    {ABOUT_LINKS.map(({ label, path }) => (
                      <Link
                        key={path}
                        href={path}
                        onClick={() => {
                          setMenuOpen(false);
                          setAboutOpen(false);
                          setGamesOpen(false);
                          setPointsOpen(false);
                        }}
                        className="text-left text-sm font-medium text-[#071F1B]/80 hover:text-[#891A1A] hover:bg-[#071F1B]/5 rounded-lg px-3 py-2.5 transition-colors block"
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Learning Journey accordion */}
              <div>
                <button
                  className="w-full flex items-center justify-between text-base font-medium text-[#071F1B] hover:text-[#891A1A] hover:bg-[#071F1B]/5 rounded-xl px-4 py-3 transition-colors"
                  onClick={() => setGamesOpen(o => !o)}
                  data-testid="link-nav-games"
                >
                  Learning Journey
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${gamesOpen ? "rotate-180" : ""}`} />
                </button>
                {gamesOpen && (
                  <div className="ml-4 mt-1 flex flex-col gap-0.5 border-l-2 border-[#D4AF6A]/40 pl-4">
                    {GAMES.map(({ label, path }) => (
                      <Link
                        key={path}
                        href={path}
                        onClick={() => {
                          setMenuOpen(false);
                          setAboutOpen(false);
                          setGamesOpen(false);
                          setPointsOpen(false);
                        }}
                        className="text-left text-sm font-medium text-[#071F1B]/80 hover:text-[#891A1A] hover:bg-[#071F1B]/5 rounded-lg px-3 py-2.5 transition-colors block"
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Points Calculator accordion */}
              <div>
                <button
                  className="w-full flex items-center justify-between text-base font-medium text-[#071F1B] hover:text-[#891A1A] hover:bg-[#071F1B]/5 rounded-xl px-4 py-3 transition-colors"
                  onClick={() => setPointsOpen(o => !o)}
                  data-testid="link-nav-points-calculator"
                >
                  Points Calculator
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${pointsOpen ? "rotate-180" : ""}`} />
                </button>
                {pointsOpen && (
                  <div className="ml-4 mt-1 flex flex-col gap-0.5 border-l-2 border-[#D4AF6A]/40 pl-4">
                    {POINTS_CALCULATOR_LINKS.map(({ label, path }) => (
                      <Link
                        key={path}
                        href={path}
                        onClick={() => {
                          setMenuOpen(false);
                          setAboutOpen(false);
                          setGamesOpen(false);
                          setPointsOpen(false);
                        }}
                        className="text-left text-sm font-medium text-[#071F1B]/80 hover:text-[#891A1A] hover:bg-[#071F1B]/5 rounded-lg px-3 py-2.5 transition-colors block"
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Remaining links */}
              {NAV_LINKS.slice(1).map(({ label, path }) => (
                <Link
                  key={path}
                  href={path}
                  onClick={() => {
                    setMenuOpen(false);
                    setAboutOpen(false);
                    setGamesOpen(false);
                    setPointsOpen(false);
                  }}
                  className="text-left text-base font-medium text-[#071F1B] hover:text-[#891A1A] hover:bg-[#071F1B]/5 rounded-xl px-4 py-3 transition-colors block"
                >
                  {label}
                </Link>
              ))}

              {/* Divider */}
              <div className="my-2 border-t border-[#D4AF6A]/20" />

              {/* Login also inside drawer for convenience */}
              {user ? (
                <>
                  {user.role === "ADMIN" && (
                    <button
                      onClick={() => { setMenuOpen(false); go("/admin"); }}
                      className="flex items-center gap-2.5 text-base font-medium text-[#071F1B] hover:text-[#891A1A] hover:bg-[#071F1B]/5 rounded-xl px-4 py-3 transition-colors"
                    >
                      <Settings className="w-5 h-5 shrink-0" /> Admin Panel
                    </button>
                  )}
                  <button
                    onClick={() => { setMenuOpen(false); logout(); go("/"); }}
                    className="flex items-center gap-2.5 text-base font-medium text-red-600 hover:bg-red-50 rounded-xl px-4 py-3 transition-colors"
                  >
                    <LogOut className="w-5 h-5 shrink-0" /> Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={() => { setMenuOpen(false); go("/login"); }}
                  className="flex items-center gap-2.5 text-base font-medium text-[#071F1B] hover:text-[#891A1A] hover:bg-[#071F1B]/5 rounded-xl px-4 py-3 transition-colors"
                >
                  <CircleUser className="w-5 h-5 shrink-0" /> Login
                </button>
              )}
            </nav>

            <Button
              className="mt-6 bg-[#891A1A] hover:bg-[#6E1515] text-white rounded-2xl h-12 text-base font-semibold"
              onClick={() => go("/book-session")}
              data-testid="button-book-session-mobile"
            >
              Book a Session
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
