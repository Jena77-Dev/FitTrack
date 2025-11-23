import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useAuth } from "../context/authContext";
import { User, Mail, Lock, Eye, EyeOff, Dumbbell } from "lucide-react";
import Footer from "../components/Footer";

const Login = () => {
    const navigate = useNavigate();
    const { isAuthenticated, setAuthenticated, login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        console.log(isAuthenticated);
        if (isAuthenticated) {
            navigate("/");
        }
    }, [isAuthenticated]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const url = "http://localhost:5000/api/user/login";
            const response = await axios.post(url, { email, password });

            if (response.status === 200) {
                login(response.data.token);
                localStorage.setItem("token", response.data.token);
                localStorage.setItem("user", JSON.stringify(response.data.user));
                toast.success(response.data.message || "Login successful!");
                setAuthenticated(true);
                navigate("/dashboard");
            }
        } catch (err) {
            setError(err.message);
            if (err.response) toast.error(err.response.data.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex-col font-display items-center justify-center bg-background-dark dark:bg-background-dark">
            <header className="w-full">
                <div className="container mx-auto flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3">
                        {/* <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                            <path
                                clipRule="evenodd"
                                d="M24 18.4228L42 11.475V34.3663C42 34.7796 41.7457 35.1504 41.3601 35.2992L24 42V18.4228Z"
                                fill="currentColor"
                                fillRule="evenodd"
                            />
                            <path
                                clipRule="evenodd"
                                d="M24 8.18819L33.4123 11.574L24 15.2071L14.5877 11.574L24 8.18819ZM9 15.8487L21 20.4805V37.6263L9 32.9945V15.8487ZM27 37.6263V20.4805L39 15.8487V32.9945L27 37.6263ZM25.354 2.29885C24.4788 1.98402 23.5212 1.98402 22.646 2.29885L4.98454 8.65208C3.7939 9.08038 3 10.2097 3 11.475V34.3663C3 36.0196 4.01719 37.5026 5.55962 38.098L22.9197 44.7987C23.6149 45.0671 24.3851 45.0671 25.0803 44.7987L42.4404 38.098C43.9828 37.5026 45 36.0196 45 34.3663V11.475C45 10.2097 44.2061 9.08038 43.0155 8.65208L25.354 2.29885Z"
                                fill="currentColor"
                                fillRule="evenodd"
                            />
                        </svg> */}
                         <Dumbbell className="w-8 h-8 text-primary mb-1" />
                        <h1 className="text-xl font-bold text-neutral-100 dark:text-neutral-100">FitTrack</h1>
                    </div>
                    <Link to="/register"
                        // href="#"
                        className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary hidden"
                    >
                        Sign Up
                    </Link>
                </div>
            </header>

            <main className="flex flex-1 items-center justify-center">
                {/* <div className="w-full max-w-md space-y-8 px-4 py-12 sm:px-6 lg:px-8"> */}
                <div className="w-full max-w-md space-y-8 px-4 ">

                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
                            <Dumbbell className="w-8 h-8 text-white" />
                        </div>
                        {/* <h1 className="text-3xl font-bold text-gray-900 mb-2">FitTrack</h1>
                        <p className="text-gray-600">Your fitness journey starts here</p> */}
                    </div>
                    <div class="text-center">
                        <h2 class="text-3xl font-extrabold text-neutral-100 dark:text-neutral-100">Welcome Back</h2>
                        <p class="mt-2 text-m text-gray-400 dark:text-neutral-300">Login to manage your gym activities.</p>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                            type="email"
                            placeholder="Username or Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 rounded-md bg-[#161010] text-white placeholder-gray-400 focus:ring-2 focus:ring-primary"
                            required
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 rounded-md bg-[#161010] text-white placeholder-gray-400 focus:ring-2 focus:ring-primary"
                            required
                        />

                        <div className="text-right">
                            <button
                                type="button"
                                className="text-sm text-primary hover:underline"
                                onClick={() => toast.info("Forgot password flow pending")}
                            >
                                Forgot your password?
                            </button>
                        </div>

                        {error && (
                            <div className="text-primary text-sm text-center">{error}</div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary hover:bg-primary/40 text-white font-semibold py-3 rounded-md transition disabled:opacity-50"
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-gray-400">
                        Don't have an account?{" "}
                        <button
                            onClick={() => navigate("/register")}
                            className="text-primary font-semibold"
                        >
                            Sign Up
                        </button>
                    </p>
                </div>
            </main>
            
            <Footer/>

        </div>
    );


};

export default Login;
