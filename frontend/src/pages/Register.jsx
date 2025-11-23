import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";
import { Dumbbell } from "lucide-react";
import Footer from "../components/Footer";

const Register = () => {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const url = "http://localhost:5000/api/user/register";
      const response = await axios.post(url, {
        firstName,
        lastName,
        email,
        password,
      });

      if (response.status === 201) {
        toast.success(response.data.message);
        navigate("/login");
      }
    } catch (err) {
      setError(err.message);
      if (err.response) toast.error(err.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen font-display flex-col items-center justify-center bg-background-dark ">
      <header className="w-full">
        <div className="container mx-auto flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Dumbbell className="w-8 h-8 text-primary mb-1" />
            <h1 className="text-xl font-bold text-neutral-100 dark:text-neutral-100">FitTrack</h1>
          </div>
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center">
        {/* <div className="w-full max-w-md p-8 rounded-2xl shadow-lg">// max-w-md space-y-8 px-4 py-12 sm:px-6 lg:px-8 */}
        <div className="w-full max-w-md  ">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-2">
              <Dumbbell className="w-8 h-8 text-white" />
            </div>
            {/* <h1 className="text-3xl font-bold text-gray-900 mb-2">FitTrack</h1>
              <p className="text-gray-600">Your fitness journey starts here</p> */}
          </div>
          <h2 className="text-center text-2xl font-bold text-white mb-1">
            Create Account
          </h2>
          <p className="text-center text-gray-400 mb-3">
            Join us and start your fitness journey.
          </p>

          <form onSubmit={handleSubmit} className="space-y-2">
            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full px-4 py-3 rounded-md bg-[#161010] text-white placeholder-gray-400 focus:ring-2 focus:ring-primary"
              required
            />

            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full px-4 py-3 rounded-md bg-[#161010] text-white placeholder-gray-400 focus:ring-2 focus:ring-primary"
              required
            />

            <input
              type="email"
              placeholder="Email Address"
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

            {error && (
              <div className="text-red-500 text-sm text-center">{error}</div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/40 text-white font-semibold py-3 rounded-md transition disabled:opacity-50"
            >
              {loading ? "Creating..." : "Sign Up"}
            </button>
          </form>

          <p className="mt-6 text-center text-gray-400">
            Already have an account?{" "}
            <button
              onClick={() => navigate("/login")}
              className="text-primary font-semibold"
            >
              Sign In
            </button>
          </p>
        </div>
      </main>

      <Footer/>
    </div>
  );
};

export default Register;
