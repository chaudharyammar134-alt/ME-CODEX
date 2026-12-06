import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { motion } from "motion/react";
import { Circle, Eye, EyeOff, Github, ArrowUpRight } from "lucide-react";

const heroSequence = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function App() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [notice, setNotice] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    if (password !== confirmPassword) {
      setNotice("The passwords do not match yet.");
      return;
    }
    setNotice("Your student details are ready. Account creation will work once CampusOS is connected to a backend.");
  }

  return (
    <main className="flex min-h-screen w-full bg-black selection:bg-white/30 p-2 transition-all duration-500 lg:h-screen lg:overflow-hidden lg:p-4">
      <section className="relative hidden h-full w-full flex-col items-center justify-end overflow-hidden rounded-3xl px-12 pb-32 shadow-2xl lg:flex lg:w-[52%]" aria-labelledby="hero-title">
        <video className="absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline aria-hidden="true">
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260506_081238_406ed0e3-5d83-436e-a512-0bbff7ec5b95.mp4" type="video/mp4" />
        </video>

        <motion.div className="z-10 w-full max-w-xs space-y-8" variants={heroSequence} initial="hidden" animate="visible">
          <motion.div variants={heroItem} className="flex items-center gap-2">
            <Circle className="fill-white text-white" size={22} strokeWidth={2.2} aria-hidden="true" />
            <span className="text-xl font-semibold tracking-tight">CampusOS</span>
          </motion.div>

          <motion.div variants={heroItem} className="space-y-3 text-center">
            <h1 id="hero-title" className="whitespace-nowrap text-4xl font-medium tracking-tight">Join CampusOS</h1>
            <p className="px-4 text-sm leading-relaxed text-white/60">Set up your student account in three quick steps.</p>
          </motion.div>

          <motion.div variants={heroItem} className="space-y-3" aria-label="Account setup phases">
            <StepItem number={1} text="Enter your student details" active />
            <StepItem number={2} text="Create a secure login" />
            <StepItem number={3} text="Join your campus community" />
          </motion.div>
        </motion.div>
      </section>

      <section className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-4 py-12 sm:px-12 lg:overflow-hidden lg:px-16 lg:py-6 xl:px-24" aria-labelledby="form-title">
        <motion.div className="w-full max-w-xl space-y-8 sm:space-y-10 lg:space-y-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, ease: "easeOut" }}>
          <header className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-white/40 lg:hidden">CampusOS · Student Portal</p>
            <h2 id="form-title" className="text-3xl font-medium tracking-tight">Create your student account</h2>
            <p className="text-sm text-white/40">Use your college details to get started with CampusOS.</p>
          </header>

          <div className="grid grid-cols-2 gap-4">
            <SocialButton icon={<ChromeMark />} label="Google" onClick={() => setNotice("Google sign-up is not connected yet.")} />
            <SocialButton icon={<Github size={18} />} label="GitHub" onClick={() => setNotice("GitHub sign-up is not connected yet.")} />
          </div>

          <div className="relative flex items-center" aria-hidden="true">
            <div className="w-full border-t border-white/10" />
            <span className="absolute left-1/2 -translate-x-1/2 bg-black px-4 text-xs font-medium uppercase tracking-widest text-white/40">Or</span>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit} onChange={() => setNotice("")}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <InputGroup label="First Name" placeholder="e.g. Alex" type="text" name="firstName" autoComplete="given-name" required />
              <InputGroup label="Last Name" placeholder="e.g. Morgan" type="text" name="lastName" autoComplete="family-name" required />
            </div>
              <InputGroup label="College email" placeholder="you@college.edu" type="email" name="email" autoComplete="email" required />
            <InputGroup label="Student ID" placeholder="Enter your student ID" type="text" name="studentId" autoComplete="off" required />
            <div className="space-y-2">
              <InputGroup
                label="Password"
                placeholder="Create a password"
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="new-password"
                minLength={8}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                endAdornment={
                  <button type="button" onClick={() => setShowPassword((shown) => !shown)} className="rounded-md p-1 text-white/40 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30" aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword}>
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
              />
              <p className="text-xs text-white/35">Use at least 8 characters, including a letter and a number.</p>
              {password.length > 0 && password.length < 8 && <p className="text-xs text-amber-300/90" aria-live="polite">Add {8 - password.length} more {8 - password.length === 1 ? "character" : "characters"}.</p>}
            </div>

            <div className="space-y-2">
              <InputGroup
                label="Confirm password"
                placeholder="Enter your password again"
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                endAdornment={
                  <button type="button" onClick={() => setShowConfirmPassword((shown) => !shown)} className="rounded-md p-1 text-white/40 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30" aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"} aria-pressed={showConfirmPassword}>
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
              />
              {confirmPassword.length > 0 && <p className={`text-xs ${password === confirmPassword ? "text-emerald-300" : "text-amber-300/90"}`} aria-live="polite">{password === confirmPassword ? "Passwords match." : "Passwords do not match yet."}</p>}
            </div>

            <label className="flex items-start gap-3 text-xs leading-relaxed text-white/50">
              <input name="terms" type="checkbox" required className="mt-0.5 size-4 accent-white" />
              <span>I agree to the CampusOS student account terms.</span>
            </label>

            <button type="submit" className="mt-4 flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-white font-semibold text-black transition hover:bg-white/90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black">
              Create Account <ArrowUpRight size={17} aria-hidden="true" />
            </button>
            <p className="min-h-5 text-center text-xs text-emerald-300" role="status" aria-live="polite">{notice}</p>
          </form>

          <p className="text-center text-sm text-white/45">Already have a CampusOS account? <button type="button" className="font-medium text-white transition hover:text-white/70" onClick={() => setNotice("The CampusOS login page is not connected in this React demo yet.")}>Log in</button></p>
        </motion.div>
      </section>
    </main>
  );
}

type StepItemProps = { number: number; text: string; active?: boolean };

function StepItem({ number, text, active = false }: StepItemProps) {
  return (
    <div className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm ${active ? "border border-white bg-white text-black" : "border-none bg-brand-gray text-white"}`}>
      <span className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-semibold ${active ? "bg-black text-white" : "bg-white/10 text-white/40"}`}>{number}</span>
      <span className="font-medium">{text}</span>
    </div>
  );
}

type SocialButtonProps = { icon: ReactNode; label: string; onClick?: () => void };

function SocialButton({ icon, label, onClick }: SocialButtonProps) {
  return (
    <button type="button" onClick={onClick} className="flex h-12 items-center justify-center gap-3 rounded-xl border border-white/10 bg-black text-sm font-medium text-white transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30">
      <span className="flex items-center justify-center">{icon}</span>
      <span>Continue with {label}</span>
    </button>
  );
}

type InputGroupProps = {
  label: string;
  placeholder: string;
  type: string;
  name: string;
  autoComplete?: string;
  required?: boolean;
  minLength?: number;
  value?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  endAdornment?: ReactNode;
};

function InputGroup({ label, placeholder, type, name, autoComplete, required = false, minLength, value, onChange, endAdornment }: InputGroupProps) {
  const id = `campusos-${name}`;
  return (
    <label className="block space-y-2" htmlFor={id}>
      <span className="block text-sm font-medium text-white">{label}</span>
      <span className="relative block">
        <input id={id} name={name} type={type} placeholder={placeholder} autoComplete={autoComplete} required={required} minLength={minLength} value={value} onChange={onChange} className={`h-11 w-full rounded-xl border-none bg-brand-gray px-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-white/20 ${endAdornment ? "pr-12" : ""}`} />
        {endAdornment && <span className="absolute inset-y-0 right-3 flex items-center">{endAdornment}</span>}
      </span>
    </label>
  );
}

function ChromeMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" fill="#fff" />
      <path d="M12 12h10.4A10.5 10.5 0 0 0 4.1 4.7l5.2 9" fill="#ea4335" />
      <path d="m9.3 13.7-5.2-9A10.5 10.5 0 0 0 12 22.5l5.2-9" fill="#34a853" />
      <path d="M9.3 13.7 4.1 4.7A10.5 10.5 0 0 0 12 22.5h.1l5.1-9" fill="#fbbc05" />
      <circle cx="12" cy="12" r="4.6" fill="#4285f4" stroke="#fff" strokeWidth="1.4" />
    </svg>
  );
}
