import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { EyeCloseIcon, EyeIcon } from "../../icons";
import Label from "../form/Label";
import Input from "../form/input/InputField";
import Checkbox from "../form/input/Checkbox";
import Button from "../ui/button/Button";
import { mockLogin } from "../../utils/auth.ts";

export default function SignInForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation first
    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    const user = mockLogin(email, password);

    if (!user) {
      setError("Invalid email or password");
      return;
    }

    // Clear error before navigating
    setError("");
    navigate("/dashboard");
  };

  return (
    <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto px-6">
      {/* Logo */}
      <div className="mb-10 text-center">
        <img
          src="/images/logo/Qui-suite-website/qi-full-logo.png"
          alt="Qi Suite"
          className="mx-auto h-20"
        />
      </div>

      {/* Heading */}
      <div className="mb-6 text-center">
        <h1 className="mb-2 font-semibold text-[#304d2a] text-2xl">
          Welcome back
        </h1>
        <p className="text-sm text-gray-500">
          Sign in to continue managing audits, suppliers, and quality operations.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="space-y-6">
          {/* Email */}
          <div>
            <Label>
              Email <span className="text-error-500">*</span>
            </Label>
            <Input
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setEmail(e.target.value);
                if (error) setError(""); // Clear error while typing
              }}
            />
          </div>

          {/* Password */}
          <div>
            <Label>
              Password <span className="text-error-500">*</span>
            </Label>

            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setPassword(e.target.value);
                  if (error) setError(""); // Clear error while typing
                }}
              />

              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
              >
                {showPassword ? (
                  <EyeIcon className="fill-gray-500 size-5" />
                ) : (
                  <EyeCloseIcon className="fill-gray-500 size-5" />
                )}
              </span>
            </div>
          </div>

          {/* Global Error Message */}
          {error && (
            <p className="text-sm text-red-500 text-center -mt-3">
              {error}
            </p>
          )}

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Checkbox checked={isChecked} onChange={setIsChecked} />
              <span className="text-sm text-gray-600">
                Keep me signed in
              </span>
            </div>

            <Link
              to="/reset-password"
              className="text-sm text-[#638140] hover:text-[#304d2a]"
            >
              Forgot password?
            </Link>
          </div>

          {/* Button */}
          <Button
            type="submit"
            className="w-full bg-[#e57e25] hover:bg-[#cf6f1e] text-white"
            size="sm"
          >
            Sign in
          </Button>
        </div>
      </form>

      {/* Footer */}
      <p className="mt-10 text-xs text-center text-gray-400">
        Secure access to Qi Suite. Contact your administrator if you need help signing in.
      </p>
    </div>
  );
}
