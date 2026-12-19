import { Link } from "react-router-dom";
import khwopaLogo from '../../assets/KhwopaCollegeOfEngineeringLogo.webp';
import LoginForm from '../LoginForm';
import { ToastContainer } from 'react-toastify';

const LoginPage = () => {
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
                                className="mx-auto mb-4 h-[150px] w-[150px] object-contain"
                            />
                            <h1 className="mb-3 text-2xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                                Welcome Back!
                            </h1>
                            <p className="text-sm text-gray-500 sm:text-xl">
                                Sign in to your account
                            </p>
                        </header>
                    </div>
                    <LoginForm />
                    <div
                        className="mt-5 flex flex-wrap items-center justify-center gap-2 text-center
                        text-sm text-gray-500 sm:mt-6 sm:text-lg"
                    >
                        <span>Don't have an account?</span>
                        <Link
                            to="/signup"
                            className="font-semibold text-blue-600 transition hover:text-blue-800"
                        >
                            Sign Up
                        </Link>
                    </div>
                </section>
            </main>
            <ToastContainer position="top-right" autoClose={3000} aria-label="Notifications" />
        </div>
    );
};

export default LoginPage;
