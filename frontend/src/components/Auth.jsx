import React from "react";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../contexts/authStore";
import axios from "axios";
import { toast } from "react-toastify";

const Auth = () => {
  const { token, setToken, navigate, backendUrl } = useContext(AuthContext);
  const [currState, setCurrState] = useState("Login");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (e) => {
    console.log("SUBMIT TRIGGERED", currState, email, password);
    e.preventDefault();
    try {
      if (currState === "Sign Up") {
        const res = await axios.post(backendUrl + "/api/auth/register", {
          username,
          email,
          pwd: password,
        });
        if (res.data.success) {
          setToken(res.data.token);
          localStorage.setItem("token", res.data.token);
          toast.success("Account created successfully!");
          navigate("/dashboard");
        } else {
          toast.error(res.data.message);
        }
      } else {
        const res = await axios.post(backendUrl + "/api/auth/login", {
          email,
          pwd: password,
        });

        if (res.data.success) {
          setToken(res.data.token);
          localStorage.setItem("token", res.data.token);
          toast.success("Logged in successfully!");
          navigate("/dashboard");
        } else {
          toast.error(res.data.message);
        }
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Something went wrong!");
    }
  };

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (token) {
      navigate("/dashboard");
    } else if (storedToken && !token) {
      setToken(storedToken);
    }
  }, [token, navigate, setToken]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 to-slate-100 px-4 mt-6">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-300">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-semibold text-slate-900 mb-2">
              {currState === "Login" ? "Welcome back" : "Create account"}
            </h1>
            <p className="text-slate-600 text-sm">
              {currState === "Login"
                ? "Enter your credentials to access your account"
                : "Sign up to get started with Figma-Lite"}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={onSubmitHandler} className="space-y-5">
            {currState === "Sign Up" && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Name
                </label>
                <input
                  onChange={(e) => setUsername(e.target.value)}
                  value={username}
                  type="text"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none text-slate-900"
                  placeholder="John Doe"
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email
              </label>
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                type="email"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none text-slate-900"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>
              <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                type="password"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none text-slate-900"
                placeholder="••••••••"
                required
              />
            </div>

            {currState === "Login" && (
              <div className="flex justify-end">
                <button
                  type="button"
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-colors shadow-lg shadow-blue-500/30 cursor-pointer"
            >
              {currState === "Login" ? "Sign in" : "Create account"}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-600">
              {currState === "Login"
                ? "Don't have an account? "
                : "Already have an account? "}
              <button
                onClick={() =>
                  setCurrState(currState === "Login" ? "Sign Up" : "Login")
                }
                className="text-blue-600 hover:text-blue-700 font-medium transition-colors cursor-pointer"
              >
                {currState === "Login" ? "Sign up" : "Sign in"}
              </button>
            </p>
          </div>
        </div>

        {/* Additional info */}
        <p className="text-center text-xs text-slate-500 mt-6">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
};

export default Auth;
