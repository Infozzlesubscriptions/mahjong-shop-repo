"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter, usePathname } from "next/navigation";
;
import { Eye, EyeOff, Mail, Lock, User, Check, ArrowLeft, Info, BookOpen, Users, TrendingUp, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

const fade = {
  hidden: { opacity: 0, y: 14 },
  show:   { opacity: 1, y: 0,  transition: { duration: 0.3 } },
  exit:   { opacity: 0, y: -10, transition: { duration: 0.18 } },
};

type View = "login" | "forgot" | "forgot-sent" | "change-password" | "change-done";

export default function Login() {
  const router = useRouter();
  const navigate = (path) => router.push(path);
  const [view, setView]           = useState<View>("login");

  const [email, setEmail]         = useState("");
  const [password, setPassword]   = useState("");
  const [showPass,  setShowPass]  = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user, login } = useAuth();
  const { toast } = useToast();

  React.useEffect(() => {
    if (user) {
      if (user.role === 'ADMIN' || user.role === 'admin') {
        router.push('/admin');
      } else {
        router.push('/');
      }
    }
  }, [user, router]);

  const [resetEmail, setResetEmail] = useState("");
  const [resetErr,   setResetErr]   = useState("");

  const [cpCurrent,  setCpCurrent]  = useState("");
  const [cpNew,      setCpNew]      = useState("");
  const [cpConfirm,  setCpConfirm]  = useState("");
  const [showCp,     setShowCp]     = useState({ cur: false, nw: false, cf: false });
  const [cpErrors,   setCpErrors]   = useState<Record<string,string>>({});

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast({
        title: "Error",
        description: "Please enter your email and password.",
        variant: "destructive",
      });
      return;
    }
    
    setIsSubmitting(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
      const res = await fetch(`${apiUrl}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.message || "Invalid credentials");
      }
      
      login(data.access_token, {
        id: data.user.id,
        email: data.user.email,
        name: data.user.name,
        role: data.user.role,
      });
      
      toast({
        title: "Success",
        description: "Welcome back!",
      });
      
      if (data.user.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (error: any) {
      toast({
        title: "Login failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleForgot(e: React.FormEvent) {
    e.preventDefault();
    if (!resetEmail.trim() || !/\S+@\S+\.\S+/.test(resetEmail)) {
      setResetErr("Please enter a valid email address.");
      return;
    }
    setResetErr("");
    setView("forgot-sent");
  }

  function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string,string> = {};
    if (!cpCurrent.trim()) errs.current = "Required";
    if (cpNew.length < 8)  errs.new     = "Minimum 8 characters";
    if (cpNew !== cpConfirm) errs.confirm = "Passwords do not match";
    setCpErrors(errs);
    if (Object.keys(errs).length === 0) setView("change-done");
  }

  const inputBase =
    "w-full border bg-[#F8F5EF] rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#891A1A]/25 transition placeholder:text-stone-400 text-stone-800";

  return (
    <div className="flex flex-col bg-[#f5f0e8]">
      <SiteHeader />
      {/* Split body — fills exactly the first viewport below the fixed header */}
      <div
        className="flex"
        style={{ height: "calc(100vh - 64px)", marginTop: "64px" }}
      >

        {/* ── LEFT HERO PANEL ── */}
        <div
          className="hidden lg:flex flex-col w-[55%] relative overflow-hidden"
          style={{ background: "linear-gradient(145deg, #052016 0%, #093326 50%, #071F1B 100%)" }}
        >
          {/* Subtle tile watermark */}
          <div
            className="absolute inset-0 opacity-[0.05] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Ctext x='10' y='58' font-size='52' fill='white' font-family='serif'%3E中%3C/text%3E%3C/svg%3E")`,
              backgroundSize: "80px 80px",
            }}
          />

          {/* Content — aligned to header logo */}
          <div
            className="relative z-10 pr-10 flex flex-col justify-center h-full"
            style={{ paddingLeft: "max(calc((100vw - 80rem) / 2 + 1.5rem), 2rem)" }}
          >
            {/* Eyebrow */}
            <p className="text-[#D4AF6A] text-xs font-bold tracking-[0.25em] uppercase mb-3">
              Welcome to
            </p>

            {/* Headline */}
            <h2 className="font-serif text-5xl xl:text-6xl font-bold text-white leading-[1.08] mb-3">
              Mahjong Success
            </h2>

            {/* Sub-copy */}
            <p className="text-white text-base font-medium leading-relaxed mb-1">
              Your journey to mastering Mahjong starts here.
            </p>
            <p className="text-stone-300 text-sm leading-relaxed mb-5 max-w-sm">
              Join a growing community of players who are learning, playing, and succeeding through structured training, guided gameplay, social events, and continuous skill development.
            </p>

            {/* CTAs */}
            <div className="flex flex-col gap-3 max-w-xs">
              <button
                onClick={() => navigate("/about-mahjong")}
                className="inline-flex items-center justify-center bg-[#891A1A] hover:bg-[#6E1515] text-white text-sm font-bold tracking-widest uppercase px-6 py-3.5 rounded-2xl transition-colors"
              >
                Learn. Play. Succeed.
              </button>
              <button
                onClick={() => { window.location.href = "/#variants"; }}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm text-white text-sm font-medium px-5 py-3 rounded-2xl transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                Explore Courses
              </button>
            </div>

          </div>
        </div>

        {/* ── RIGHT FORM PANEL ── */}
        <div className="flex-1 flex items-center justify-center px-8 py-6 bg-[#faf7f2] overflow-y-auto">
          <div className="w-full max-w-[520px]">
            <AnimatePresence mode="wait">

              {/* ─── LOGIN ─── */}
              {view === "login" && (
                <motion.div key="login" variants={fade} initial="hidden" animate="show" exit="exit">
                  {/* Tile emblem */}
                  <div className="text-center mb-4">
                    <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-[#f0ebe0] border border-[#e0d8c8] flex items-center justify-center shadow-sm text-[12px]">
                      <span className="font-serif text-3xl text-[#891A1A] leading-none" style={{ fontFamily: "serif" }}>中</span>
                    </div>
                    <h1 className="font-serif text-2xl font-bold text-stone-900">Welcome</h1>
                    <p className="text-stone-500 text-sm mt-1">Sign in to your Mahjong Success account.</p>
                  </div>

                  {/* Info banner */}
                  <div className="flex items-start gap-2.5 bg-[#edf5f0] border border-[#2D6A4F]/20 text-[#2D6A4F] rounded-xl px-4 py-2.5 mb-3 text-xs leading-relaxed">
                    <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>Your login credentials are sent automatically to your email after completing a booking.</span>
                  </div>

                  <div className="bg-white border border-stone-200 rounded-2xl shadow-sm p-4 space-y-3">
                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-stone-600 mb-1.5 tracking-wide uppercase">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                        <input
                          type="email"
                          value={email}
                          onChange={e => setEmail(e.target.value)}
                          placeholder="your@email.com"
                          autoComplete="email"
                          className={inputBase + " border-stone-200"}
                        />
                      </div>
                    </div>

                    {/* Password */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-xs font-semibold text-stone-600 tracking-wide uppercase">Password</label>
                        <button
                          type="button"
                          onClick={() => setView("forgot")}
                          className="text-xs text-[#891A1A] hover:underline"
                        >
                          Forgot password?
                        </button>
                      </div>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                        <input
                          type={showPass ? "text" : "password"}
                          value={password}
                          onChange={e => setPassword(e.target.value)}
                          placeholder="Your password"
                          autoComplete="current-password"
                          className={inputBase + " pr-10 border-stone-200"}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPass(s => !s)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors"
                          tabIndex={-1}
                        >
                          {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={handleLogin as any}
                      disabled={isSubmitting}
                      className="w-full bg-[#891A1A] hover:bg-[#6E1515] text-white text-sm font-semibold rounded-xl h-11 transition-colors mt-1 disabled:opacity-70 flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? "Signing in..." : "Sign In"}
                    </button>

                    {/* Divider */}
                    <div className="relative flex items-center gap-3 py-1">
                      <div className="flex-1 h-px bg-stone-200" />
                      <span className="text-xs text-stone-400">or continue with</span>
                      <div className="flex-1 h-px bg-stone-200" />
                    </div>

                    {/* Social buttons */}
                    <div className="grid grid-cols-2 gap-3">
                      <button className="flex items-center justify-center gap-2 border border-stone-200 bg-[#F8F5EF] hover:bg-stone-100 rounded-xl h-10 text-xs font-medium text-stone-700 transition-colors">
                        <svg className="w-4 h-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                        Continue with Google
                      </button>
                      <button className="flex items-center justify-center gap-2 border border-stone-200 bg-[#F8F5EF] hover:bg-stone-100 rounded-xl h-10 text-xs font-medium text-stone-700 transition-colors">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701z"/></svg>
                        Continue with Apple
                      </button>
                    </div>
                  </div>

                  <div className="text-center mt-3 space-y-1.5">
                    <p className="text-xs text-stone-500">
                      Don't have an account?{" "}
                      <button onClick={() => navigate("/book-session")} className="text-[#891A1A] hover:underline font-medium">
                        Book a session
                      </button>
                    </p>
                    <p className="text-xs text-stone-500">
                      Have a question?{" "}
                      <button onClick={() => navigate("/contact")} className="text-[#891A1A] hover:underline font-medium">
                        Enquire here
                      </button>
                    </p>
                  </div>
                </motion.div>
              )}

              {/* ─── FORGOT PASSWORD ─── */}
              {view === "forgot" && (
                <motion.div key="forgot" variants={fade} initial="hidden" animate="show" exit="exit">
                  <button
                    onClick={() => setView("login")}
                    className="flex items-center gap-1.5 text-xs text-stone-500 hover:text-[#891A1A] transition-colors mb-6"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
                  </button>

                  <div className="text-center mb-7">
                    <div className="w-14 h-14 rounded-2xl bg-[#f9f3e6] border border-[#e8dcc6] flex items-center justify-center mx-auto mb-4">
                      <Mail className="w-6 h-6 text-[#D4AF6A]" />
                    </div>
                    <h1 className="font-serif text-2xl font-bold text-stone-900">Forgot Password?</h1>
                    <p className="text-stone-500 text-sm mt-1.5 max-w-xs mx-auto leading-relaxed">
                      Enter the email address linked to your account and we'll send you a reset link.
                    </p>
                  </div>

                  <form onSubmit={handleForgot} className="bg-white border border-stone-200 rounded-2xl shadow-sm p-6 space-y-4">
                    {resetErr && (
                      <div className="bg-red-50 border border-red-200 text-red-600 text-xs rounded-lg px-3.5 py-2.5">
                        {resetErr}
                      </div>
                    )}
                    <div>
                      <label className="block text-xs font-semibold text-stone-600 mb-1.5 tracking-wide uppercase">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                        <input
                          type="email"
                          value={resetEmail}
                          onChange={e => setResetEmail(e.target.value)}
                          placeholder="jane@example.com"
                          className={inputBase + " border-stone-200"}
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-[#891A1A] hover:bg-[#6E1515] text-white text-sm font-semibold rounded-xl h-11 transition-colors"
                    >
                      Send Reset Link
                    </button>
                  </form>
                </motion.div>
              )}

              {/* ─── FORGOT SENT ─── */}
              {view === "forgot-sent" && (
                <motion.div key="forgot-sent" variants={fade} initial="hidden" animate="show" exit="exit">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-[#edf5f0] flex items-center justify-center mx-auto mb-6">
                      <Check className="w-9 h-9 text-[#2D6A4F]" />
                    </div>
                    <h1 className="font-serif text-2xl font-bold text-stone-900 mb-3">Check Your Email</h1>
                    <p className="text-stone-500 text-sm leading-relaxed mb-1.5">We've sent a password reset link to</p>
                    <p className="font-semibold text-stone-800 mb-5 text-sm">{resetEmail}</p>
                    <p className="text-xs text-stone-400 mb-8 max-w-xs mx-auto">
                      The link will expire in 30 minutes. If you don't see it, check your spam folder.
                    </p>
                    <div className="flex flex-col gap-3 max-w-xs mx-auto">
                      <button
                        onClick={() => setView("login")}
                        className="w-full bg-[#891A1A] hover:bg-[#6E1515] text-white text-sm font-semibold rounded-xl h-11 transition-colors"
                      >
                        Back to Sign In
                      </button>
                      <button
                        onClick={() => { setResetEmail(""); setResetErr(""); setView("forgot"); }}
                        className="text-xs text-stone-500 hover:text-[#891A1A] transition-colors"
                      >
                        Try a different email
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ─── CHANGE PASSWORD ─── */}
              {view === "change-password" && (
                <motion.div key="change-password" variants={fade} initial="hidden" animate="show" exit="exit">
                  <button
                    onClick={() => setView("login")}
                    className="flex items-center gap-1.5 text-xs text-stone-500 hover:text-[#891A1A] transition-colors mb-6"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back
                  </button>

                  <div className="text-center mb-7">
                    <div className="w-14 h-14 rounded-2xl bg-[#f2eef8] border border-[#e0d8ee] flex items-center justify-center mx-auto mb-4">
                      <Lock className="w-6 h-6 text-[#5c4a8a]" />
                    </div>
                    <h1 className="font-serif text-2xl font-bold text-stone-900">Change Password</h1>
                    <p className="text-stone-500 text-sm mt-1.5">Choose a strong new password.</p>
                  </div>

                  <form onSubmit={handleChangePassword} className="bg-white border border-stone-200 rounded-2xl shadow-sm p-6 space-y-4">

                    {/* Current */}
                    <div>
                      <label className="block text-xs font-semibold text-stone-600 mb-1.5 tracking-wide uppercase">Current Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                        <input
                          type={showCp.cur ? "text" : "password"}
                          value={cpCurrent}
                          onChange={e => setCpCurrent(e.target.value)}
                          placeholder="Your current password"
                          autoComplete="current-password"
                          className={inputBase + ` pr-10 ${cpErrors.current ? "border-red-300 bg-red-50" : "border-stone-200"}`}
                        />
                        <button type="button" onClick={() => setShowCp(s => ({ ...s, cur: !s.cur }))} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600" tabIndex={-1}>
                          {showCp.cur ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {cpErrors.current && <p className="text-xs text-red-500 mt-1">{cpErrors.current}</p>}
                    </div>

                    {/* New */}
                    <div>
                      <label className="block text-xs font-semibold text-stone-600 mb-1.5 tracking-wide uppercase">New Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                        <input
                          type={showCp.nw ? "text" : "password"}
                          value={cpNew}
                          onChange={e => setCpNew(e.target.value)}
                          placeholder="At least 8 characters"
                          autoComplete="new-password"
                          className={inputBase + ` pr-10 ${cpErrors.new ? "border-red-300 bg-red-50" : "border-stone-200"}`}
                        />
                        <button type="button" onClick={() => setShowCp(s => ({ ...s, nw: !s.nw }))} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600" tabIndex={-1}>
                          {showCp.nw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {cpErrors.new && <p className="text-xs text-red-500 mt-1">{cpErrors.new}</p>}
                      {cpNew.length > 0 && (
                        <div className="mt-2 flex items-center gap-1">
                          {[...Array(4)].map((_, i) => (
                            <div
                              key={i}
                              className={`h-1 flex-1 rounded-full transition-colors ${
                                i < Math.min(4, Math.floor(cpNew.length / 3))
                                  ? cpNew.length < 6  ? "bg-red-400"
                                  : cpNew.length < 10 ? "bg-amber-400"
                                  : "bg-[#2D6A4F]"
                                  : "bg-stone-200"
                              }`}
                            />
                          ))}
                          <span className="text-xs text-stone-400 ml-1.5">
                            {cpNew.length < 6 ? "Weak" : cpNew.length < 10 ? "Fair" : "Strong"}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Confirm */}
                    <div>
                      <label className="block text-xs font-semibold text-stone-600 mb-1.5 tracking-wide uppercase">Confirm New Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                        <input
                          type={showCp.cf ? "text" : "password"}
                          value={cpConfirm}
                          onChange={e => setCpConfirm(e.target.value)}
                          placeholder="Repeat your new password"
                          autoComplete="new-password"
                          className={inputBase + ` pr-10 ${cpErrors.confirm ? "border-red-300 bg-red-50" : cpConfirm && cpConfirm === cpNew ? "border-[#2D6A4F]/40 bg-[#edf5f0]" : "border-stone-200"}`}
                        />
                        <button type="button" onClick={() => setShowCp(s => ({ ...s, cf: !s.cf }))} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600" tabIndex={-1}>
                          {showCp.cf ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                        {cpConfirm && cpConfirm === cpNew && (
                          <Check className="absolute right-9 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#2D6A4F]" />
                        )}
                      </div>
                      {cpErrors.confirm && <p className="text-xs text-red-500 mt-1">{cpErrors.confirm}</p>}
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#891A1A] hover:bg-[#6E1515] text-white text-sm font-semibold rounded-xl h-11 transition-colors"
                    >
                      Update Password
                    </button>
                  </form>
                </motion.div>
              )}

              {/* ─── CHANGE DONE ─── */}
              {view === "change-done" && (
                <motion.div key="change-done" variants={fade} initial="hidden" animate="show" exit="exit">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-[#edf5f0] flex items-center justify-center mx-auto mb-6">
                      <Check className="w-9 h-9 text-[#2D6A4F]" />
                    </div>
                    <h1 className="font-serif text-2xl font-bold text-stone-900 mb-3">Password Updated</h1>
                    <p className="text-stone-500 text-sm leading-relaxed mb-8 max-w-xs mx-auto">
                      Your password has been changed successfully. Use your new password next time you sign in.
                    </p>
                    <div className="flex flex-col gap-3 max-w-xs mx-auto">
                      <button
                        onClick={() => { setView("login"); setCpCurrent(""); setCpNew(""); setCpConfirm(""); setCpErrors({}); }}
                        className="w-full bg-[#891A1A] hover:bg-[#6E1515] text-white text-sm font-semibold rounded-xl h-11 transition-colors"
                      >
                        Back to Sign In
                      </button>
                      <button
                        onClick={() => navigate("/")}
                        className="text-xs text-stone-500 hover:text-[#891A1A] transition-colors"
                      >
                        Return to Home
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>

      </div>
      <SiteFooter />
    </div>
  );
}
