import { Link, useNavigate } from "react-router";
import {
  ArrowRight,
  LockKeyhole,
  Mail,
  Sun,
  Moon,
  Sparkles,
  Eye,
  EyeOff,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { useLoginMutation } from "../../services/api/authApi";
import { useAppDispatch } from "../../hooks/redux";
import { setCredentials } from "../../store/slices/authSlice";

function LoginPage() {
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("kiszara-theme") === "dark",
  );

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const [serverError, setServerError] = useState("");

  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [login, { isLoading }] = useLoginMutation();

  useEffect(() => {
    localStorage.setItem("kiszara-theme", isDark ? "dark" : "light");
  }, [isDark]);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^.{8,}$/;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors = {
      email: "",
      password: "",
    };

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (!passwordRegex.test(password)) {
      newErrors.password = "Password must be at least 8 characters.";
    }

    setErrors(newErrors);
    setServerError("");

    if (newErrors.email || newErrors.password) return;

    try {
      const result = await login({
        email: email.trim(),
        password,
      }).unwrap();

      if (!result.token || !result.data?.role) {
        throw new Error("Invalid login response from server.");
      }

      if (
        result.data.role !== "admin" &&
        result.data.role !== "customer"
      ) {
        throw new Error("This account does not have access.");
      }

      dispatch(
        setCredentials({
          user: result.data,
          token: result.token,
        }),
      );

      if (result.data.role === "admin") {
        navigate("/admin/dashboard", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } catch (error: unknown) {
      const apiError = error as {
        data?: { message?: string };
        message?: string;
      };

      setServerError(
        apiError?.data?.message ||
          apiError?.message ||
          "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <main
      className={`flex min-h-screen items-center justify-center px-4 py-6 transition-colors duration-300 sm:px-6 lg:px-10 ${
        isDark
          ? "bg-[#171717] text-white"
          : "bg-[#FAF8F5] text-[#202020]"
      }`}
    >
      <div className="grid w-full max-w-[1440px] overflow-hidden transition-colors duration-300 lg:grid-cols-[1.1fr_0.9fr]">

        {/* LEFT SIDE - BRANDING */}

        <section className="relative flex min-h-[650px] flex-col justify-between overflow-hidden px-7 py-8 sm:px-10 sm:py-10 lg:min-h-[850px] lg:px-14 lg:py-40 xl:px-16">
           {/* THEME PICKER */}

          <div className="absolute right-7 top-7 sm:right-10 sm:top-10 lg:right-12 lg:top-12">
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={
                isDark ? "Switch to light mode" : "Switch to dark mode"
              }
              className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 ${
                isDark
                  ? "border-[#3A3A3A] bg-[#171717] text-white hover:bg-[#A66D70]"
                  : "border-[#E8E3DE] bg-[#FAF8F5] text-[#202020] hover:bg-[#A66D70] hover:text-white"
              }`}
            >
              {isDark ? <Sun size={19} /> : <Moon size={19} />}
            </button>
          </div>

          
          <div className="relative z-10 my-8 max-w-xl lg:my-12">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#A66D70]" />

              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A66D70] sm:text-xs">
                Discover Your Style
              </p>
            </div>

            <h1 className="font-serif text-5xl font-medium leading-[1.12] tracking-tight sm:text-6xl xl:text-7xl">
              Elegance is
              <br />
              an attitude.
              <br />
              <span className="italic text-[#A66D70]">
                Make it yours.
              </span>
            </h1>

            <p
              className={`mt-7 max-w-sm text-sm leading-8 ${
                isDark ? "text-[#B5B5B5]" : "text-[#85838A]"
              }`}
            >
              Explore timeless fashion, effortless elegance and collections
              designed to make every moment yours.
            </p>
          </div>
        </section>

        {/* RIGHT SIDE - LOGIN FORM */}

        <section className="relative flex min-h-[700px] items-center justify-center px-7 py-24 sm:px-10 lg:min-h-[850px] lg:px-14 lg:py-16 xl:px-16">

         
          {/* LOGIN CONTENT */}

          <div className="w-full max-w-lg">

            {/* HEADING */}

            <div className="mb-10">
              <div className="mb-6 flex items-center gap-3">
                <Sparkles size={17} className="text-[#A66D70]" />

                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A66D70] sm:text-xs">
                  Welcome Back
                </p>
              </div>

              <h2 className="font-serif text-4xl font-medium tracking-tight sm:text-5xl">
                Login to Your{" "}
                <span className="italic text-[#A66D70]">
                  Account.
                </span>
              </h2>

              <p
                className={`mt-5 text-sm leading-7 ${
                  isDark ? "text-[#B5B5B5]" : "text-[#85838A]"
                }`}
              >
                Welcome back to KISZARA. Enter your details
                to access your account.
              </p>
            </div>

            {/* LOGIN FORM */}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-7"
            >
              {/* EMAIL */}

              <div>
                <label
                  htmlFor="email"
                  className="mb-3 block text-xs font-semibold"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    strokeWidth={1.5}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A5A1A0]"
                  />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full border py-4 pl-12 pr-4 text-sm outline-none transition-all duration-300 ${
                      isDark
                        ? "bg-[#171717] text-white placeholder:text-[#85838A]"
                        : "bg-[#FAF8F5] text-[#202020] placeholder:text-[#A5A1A0]"
                    } ${
                      errors.email
                        ? "border-red-500"
                        : isDark
                          ? "border-[#3A3A3A]"
                          : "border-[#E8E3DE]"
                    } focus:border-[#A66D70]`}
                  />
                </div>

                {errors.email && (
                  <p className="mt-2 text-xs text-red-500">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* PASSWORD */}

              <div>
                <label
                  htmlFor="password"
                  className="mb-3 block text-xs font-semibold"
                >
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    strokeWidth={1.5}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A5A1A0]"
                  />

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full border py-4 pl-12 pr-12 text-sm outline-none transition-all duration-300 ${
                      isDark
                        ? "bg-[#171717] text-white placeholder:text-[#85838A]"
                        : "bg-[#FAF8F5] text-[#202020] placeholder:text-[#A5A1A0]"
                    } ${
                      errors.password
                        ? "border-red-500"
                        : isDark
                          ? "border-[#3A3A3A]"
                          : "border-[#E8E3DE]"
                    } focus:border-[#A66D70]`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#85838A] transition-colors hover:text-[#A66D70]"
                  >
                    {showPassword ? (
                      <EyeOff size={19} strokeWidth={1.7} />
                    ) : (
                      <Eye size={19} strokeWidth={1.7} />
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p className="mt-2 text-xs text-red-500">
                    {errors.password}
                  </p>
                )}
              </div>

              {/* FORGOT PASSWORD */}

              <div className="flex justify-end">
                <Link
                  to="/forgot-password"
                  className="text-xs font-medium text-[#A66D70] transition-colors hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              {/* SERVER ERROR */}

              {serverError && (
                <p className="text-center text-sm text-red-500">
                  {serverError}
                </p>
              )}

              {/* LOGIN BUTTON */}

              <button
                type="submit"
                disabled={isLoading}
                className={`group flex min-h-14 w-full items-center justify-center gap-3 px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A66D70] disabled:cursor-not-allowed disabled:opacity-60 ${
                  isDark
                    ? "bg-[#FAF8F5] text-[#202020] hover:bg-[#A66D70] hover:text-white"
                    : "bg-[#202020] text-white hover:bg-[#A66D70]"
                }`}
              >
                {isLoading ? "Logging in..." : "Login to Account"}

                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </form>

            {/* SIGNUP LINK */}

            <div
              className={`mt-10 border-t pt-8 text-center ${
                isDark ? "border-[#3A3A3A]" : "border-[#E8E3DE]"
              }`}
            >
              <p
                className={`text-sm ${
                  isDark ? "text-[#B5B5B5]" : "text-[#85838A]"
                }`}
              >
                Don't have an account?
              </p>

              <Link
                to="/signup"
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#A66D70] transition-colors hover:underline"
              >
                Create an Account
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* BOTTOM TEXT */}

            <p
              className={`mt-10 text-center text-[10px] uppercase tracking-[0.2em] ${
                isDark ? "text-[#85838A]" : "text-[#A5A1A0]"
              }`}
            >
              Welcome to KISZARA — Discover your style.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default LoginPage;