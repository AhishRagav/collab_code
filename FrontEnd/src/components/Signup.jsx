import React, { useContext, useState } from "react";
import axios from "../config/axios.js";
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../context/Usercontext.jsx";
import { useGoogleLogin } from "@react-oauth/google";
import { ArrowLeft, Code2 } from "lucide-react";

const Signup = () => {
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);

  const [showPassword, setShowPassword] = useState(false);
  const [showconfirmpassword, setShowconfirmpassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmpassword: "",
  });

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [id]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    if (formData.password !== formData.confirmpassword) {
      setErrorMessage("Passwords do not match!");
      return;
    }

    axios
      .post("/users/register", formData)
      .then((res) => {
        localStorage.setItem("token", res.data.token);
        setUser(res.data.user || res.data);
        navigate("/");
      })
      .catch((err) => {
        console.log(err);
        const msg =
          err.response?.data?.message ||
          err.response?.data?.errors?.[0]?.msg ||
          (typeof err.response?.data === "string"
            ? err.response.data
            : "Registration failed. Please try again.");
        setErrorMessage(msg);
      });
  };

  const handleGoogleSignIn = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const res = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
        });
        const data = await res.json();
        const userDetails = {
          email: data.email,
          firstname: data.given_name,
          lastname: data.family_name,
        };
        const { email, firstname, lastname } = userDetails;
        axios
          .post(
            "/users/google-register",
            { email, firstname, lastname },
            { withCredentials: true }
          )
          .then((res) => {
            localStorage.setItem("token", res.data.token);
            setUser(res.data.user || res.data.response || res.data);
            navigate("/");
          })
          .catch((err) => {
            console.error("Error:", err.response?.data || err.message);
          });
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    },
    onError: () => console.log("Login Failed"),
    scope: "email profile",
  });

  return (
    <div className="bg-zinc-950 min-h-screen flex flex-col justify-center items-center p-6 font-sans text-zinc-100 select-none relative">
      {/* Top Bar Back Link */}
      <div className="absolute top-6 left-6 md:top-10 md:left-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white px-3 py-1.5 rounded-lg bg-zinc-900/60 border border-zinc-800 hover:bg-zinc-800/80 transition"
        >
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </Link>
      </div>

      <div className="w-full max-w-md my-8">
        {/* Brand header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 text-white mb-4 shadow-xl shadow-black/50">
            <Code2 size={24} />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Create an account
          </h2>
          <p className="text-sm text-zinc-400 mt-1.5 font-normal">
            Start collaborating with your team in seconds
          </p>
        </div>

        {/* Card */}
        <div className="bg-zinc-900/60 border border-zinc-800/80 backdrop-blur-xl rounded-2xl p-8 shadow-2xl shadow-black/80">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="firstname"
                  className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2"
                >
                  First Name
                </label>
                <input
                  id="firstname"
                  type="text"
                  placeholder="Alex"
                  value={formData.firstname}
                  onChange={handleInputChange}
                  className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 transition font-normal"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="lastname"
                  className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2"
                >
                  Last Name
                </label>
                <input
                  id="lastname"
                  type="text"
                  placeholder="Smith"
                  value={formData.lastname}
                  onChange={handleInputChange}
                  className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 transition font-normal"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 transition font-normal"
                required
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 transition pr-10 font-normal"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200 transition"
                >
                  {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="confirmpassword"
                className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2"
              >
                Confirm Password
              </label>
              <div className="relative">
                <input
                  id="confirmpassword"
                  type={showconfirmpassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={formData.confirmpassword}
                  onChange={handleInputChange}
                  className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 transition pr-10 font-normal"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowconfirmpassword(!showconfirmpassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200 transition"
                >
                  {showconfirmpassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                </button>
              </div>
            </div>

            {errorMessage && (
              <div className="p-3 text-xs font-semibold text-red-300 bg-red-950/40 border border-red-800/60 rounded-xl text-center">
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-white hover:bg-zinc-100 text-zinc-950 py-3 rounded-xl font-bold text-sm tracking-tight transition-all duration-200 active:scale-[0.99] shadow-lg shadow-white/10 mt-2 cursor-pointer"
            >
              Create Account
            </button>

            <div className="flex items-center my-4">
              <div className="flex-grow border-t border-zinc-800"></div>
              <span className="px-3 text-zinc-500 text-xs font-medium">or continue with</span>
              <div className="flex-grow border-t border-zinc-800"></div>
            </div>

            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full bg-zinc-950 hover:bg-zinc-800/70 border border-zinc-800 text-zinc-200 py-2.5 rounded-xl text-sm font-semibold transition flex items-center justify-center gap-2 active:scale-[0.99] cursor-pointer"
            >
              <FaGoogle size={14} />
              <span>Google</span>
            </button>
          </form>

          <div className="text-center text-xs text-zinc-400 mt-6 font-normal">
            Already have an account?{" "}
            <Link to="/login" className="text-white font-bold hover:underline">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
