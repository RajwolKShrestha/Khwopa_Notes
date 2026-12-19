import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
  FaUser,
} from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import khwopaLogo from '../../assets/KhwopaCollegeOfEngineeringLogo.webp';

function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }

    if (!event.currentTarget.checkValidity()) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    toast.success("Account created successfully!");
  };

  return (
    <div>
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-linear-to-br from-[#edf5ff] via-[#e1edff] to-[#c4ddff] px-4 py-4 sm:py-6">
        <div className="pointer-events-none absolute -right-32 -top-40 h-[450px] w-[450px] rounded-full bg-blue-400/20" />
        <div className="pointer-events-none absolute -left-32 -bottom-40 h-[450px] w-[450px] rounded-full bg-blue-400/25" />
        <div className="pointer-events-none absolute right-[-100px] top-[35%] h-[350px] w-[350px] rounded-full bg-blue-300/20" />

        <section
          className="relative z-10 w-full max-w-[640px] rounded-[28px] bg-white px-6 py-6
          shadow-[0_20px_60px_rgba(59,130,246,0.12)] sm:px-10 sm:py-8 md:px-12"
        >
          <div className="mb-3 flex justify-center">
            <header className="mb-3 text-center">
              <img
                src={khwopaLogo}
                alt="Khwopa College of Engineering Logo"
                className="mx-auto mb-4 h-[120px] w-[120px] object-contain"
              />
              <h1 className="mb-2 text-2xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                Create Account
              </h1>
              <p className="text-sm text-gray-500 sm:text-xl">
                Sign up for your new account
              </p>
            </header>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <label
              className="flex h-14 items-center gap-3 rounded-2xl border border-gray-300
              px-4 transition focus-within:border-blue-500 focus-within:ring-2
              focus-within:ring-blue-100 sm:h-16 sm:gap-4 sm:px-5"
            >
              <FaUser
                aria-hidden="true"
                className="shrink-0 text-lg text-[#344054] sm:text-xl"
              />
              <span className="sr-only">Full Name</span>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Full Name"
                autoComplete="name"
                required
                className="h-full w-full min-w-0 bg-transparent text-base text-gray-800
                outline-none placeholder:text-gray-400 sm:text-xl"
              />
            </label>

            <label
              className="flex h-14 items-center gap-3 rounded-2xl border border-gray-300
              px-4 transition focus-within:border-blue-500 focus-within:ring-2
              focus-within:ring-blue-100 sm:h-16 sm:gap-4 sm:px-5"
            >
              <FaEnvelope
                aria-hidden="true"
                className="shrink-0 text-lg text-[#344054] sm:text-xl"
              />
              <span className="sr-only">Email address</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Email Address"
                autoComplete="email"
                required
                className="h-full w-full min-w-0 bg-transparent text-base text-gray-800
                outline-none placeholder:text-gray-400 sm:text-xl"
              />
            </label>

            <label
              className="flex h-14 items-center gap-3 rounded-2xl border border-gray-300
              px-4 transition focus-within:border-blue-500 focus-within:ring-2
              focus-within:ring-blue-100 sm:h-16 sm:gap-4 sm:px-5"
            >
              <FaLock
                aria-hidden="true"
                className="shrink-0 text-lg text-[#344054] sm:text-xl"
              />
              <span className="sr-only">Password</span>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Password"
                autoComplete="new-password"
                required
                className="h-full w-full min-w-0 bg-transparent text-base text-gray-800
                outline-none placeholder:text-gray-400 sm:text-xl"
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                className="shrink-0 text-lg text-[#475467] transition hover:text-blue-600 sm:text-xl"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </button>
            </label>

            <label
              className="flex h-14 items-center gap-3 rounded-2xl border border-gray-300
              px-4 transition focus-within:border-blue-500 focus-within:ring-2
              focus-within:ring-blue-100 sm:h-16 sm:gap-4 sm:px-5"
            >
              <FaLock
                aria-hidden="true"
                className="shrink-0 text-lg text-[#344054] sm:text-xl"
              />
              <span className="sr-only">Confirm Password</span>
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Re-enter Password"
                autoComplete="new-password"
                required
                className="h-full w-full min-w-0 bg-transparent text-base text-gray-800
                outline-none placeholder:text-gray-400 sm:text-xl"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((current) => !current)}
                className="shrink-0 text-lg text-[#475467] transition hover:text-blue-600 sm:text-xl"
                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
              >
                {showConfirmPassword ? <FaEye /> : <FaEyeSlash />}
              </button>
            </label>

            <button
              type="submit"
              className="flex h-14 w-full items-center justify-center gap-4 rounded-2xl
              bg-linear-to-r from-[#0879f9] to-[#1680f9] text-lg font-semibold
              text-white shadow-lg shadow-blue-500/20 transition duration-300 hover:-translate-y-0.5
              hover:shadow-xl active:translate-y-0 sm:h-16 sm:text-xl"
            >
              Sign Up
              <FaArrowRight aria-hidden="true" />
            </button>
          </form>

          <div
            className="mt-5 flex flex-wrap items-center justify-center gap-2 text-center
            text-sm text-gray-500 sm:mt-6 sm:text-lg"
          >
            <span>Already have an account?</span>
            <Link
              to="/"
              className="font-semibold text-blue-600 transition hover:text-blue-800"
            >
              Sign In
            </Link>
          </div>
        </section>
      </main>
      <ToastContainer position="top-right" autoClose={3000} aria-label="Notifications" />
    </div>
  );
}

export default SignUpPage;
