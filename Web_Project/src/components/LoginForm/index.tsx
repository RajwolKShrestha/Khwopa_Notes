import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
    FaEnvelope,
    FaLock,
    FaEye,
    FaEyeSlash,
    FaArrowRight,
} from "react-icons/fa";
import { toast } from "react-toastify";

function LoginForm() {
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!email.trim() || !password.trim()) {
            toast.error("Please fill in all fields.");
            return;
        }

        if (!event.currentTarget.checkValidity()) {
            toast.error("Please enter a valid email address.");
            return;
        }

        toast.success("Login form submitted successfully.");
    };

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
                    autoComplete="current-password"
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

            <div className="flex flex-wrap items-center justify-between gap-3 py-1">
                <label className="flex cursor-pointer items-center gap-3 text-sm text-gray-900 sm:text-lg">
                    <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(event) => setRememberMe(event.target.checked)}
                        className="h-5 w-5 cursor-pointer accent-blue-600"
                    />
                    Remember me
                </label>

                <Link
                    to="/forgot-password"
                    className="text-sm font-medium text-blue-600 transition
           hover:text-blue-800 sm:text-lg"
                >
                    Forgot Password?
                </Link>
            </div>

            <button
                type="submit"
                className="flex h-14 w-full items-center justify-center gap-4 rounded-2xl
         bg-linear-to-r from-[#0879f9] to-[#1680f9] text-lg font-semibold
          text-white shadow-lg shadow-blue-500/20 transition duration-300 hover:-translate-y-0.5
           hover:shadow-xl active:translate-y-0 sm:h-16 sm:text-xl"
            >
                Login
                <FaArrowRight aria-hidden="true" />
            </button>
        </form>
    );
}

export default LoginForm;