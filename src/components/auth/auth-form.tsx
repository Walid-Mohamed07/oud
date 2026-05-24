"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useState, useEffect, useMemo } from "react";
import { Chrome, Facebook } from "lucide-react";
import {
  LOWER_CASE_REGEX,
  UPPER_CASE_REGEX,
  NUMBER_REGEX,
  SPECIAL_CHAR_REGEX,
  EMAIL_REGEX,
  NAME_REGEX,
  PHONE_REGEX,
  PASSWORD_REGEX,
} from "@/utils/regex";
import { Country } from "@/enums/countries.enum";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";

interface AuthFormProps {
  type: "login" | "signup";
}

export default function AuthForm({ type }: AuthFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState<Country | string>("");
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [apiError, setApiError] = useState("");
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [touchedCountry, setTouchedCountry] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { login, signup, socialLogin, user } = useAuthStore();

  useEffect(() => {
    if (user) {
      router.push("/");
    }
  }, [user, router]);

  useEffect(() => {
    if (type === "signup") {
      let strength = 0;
      if (LOWER_CASE_REGEX.test(password)) strength++;
      if (UPPER_CASE_REGEX.test(password)) strength++;
      if (NUMBER_REGEX.test(password)) strength++;
      if (SPECIAL_CHAR_REGEX.test(password)) strength++;
      if (password.length >= 8) strength++;
      setPasswordStrength(strength);

      if (password && !PASSWORD_REGEX.test(password)) {
        setPasswordError(
          "Password must be at least 6 characters long and contain at least one lowercase letter, one uppercase letter, one number, and one special character."
        );
      } else {
        setPasswordError("");
      }
    }
  }, [password, type]);

  useEffect(() => {
    if (
      type === "signup" &&
      password &&
      confirmPassword &&
      password !== confirmPassword
    ) {
      setConfirmPasswordError("Passwords do not match");
    } else {
      setConfirmPasswordError("");
    }
  }, [password, confirmPassword, type]);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newName = e.target.value;
    setName(newName);
    if (newName && !NAME_REGEX.test(newName)) {
      setNameError("Invalid name");
    } else {
      setNameError("");
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newEmail = e.target.value;
    setEmail(newEmail);
    if (newEmail && !EMAIL_REGEX.test(newEmail)) {
      setEmailError("Invalid email address");
    } else {
      setEmailError("");
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPhone = e.target.value;
    setPhone(newPhone);
    if (newPhone && !PHONE_REGEX.test(newPhone)) {
      setPhoneError(
        "Invalid phone number. Please include country code (e.g., +1234567890)"
      );
    } else {
      setPhoneError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setApiError(""); // Clear previous errors
    setTouchedCountry(true); // Mark country as touched on form submission
    if (
      emailError ||
      (type === "signup" &&
        (nameError ||
          passwordError ||
          confirmPasswordError ||
          phoneError ||
          !country))
    ) {
      console.error("Invalid form");
      return;
    }
    setLoading(true);

    try {
      if (type === "signup") {
        await signup({ name, email, password, phone, country });
      } else {
        await login({ email, password });
      }
    } catch (error: any) {
      console.error(error);
      setApiError(error.message || "An unknown error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (provider: "google" | "facebook") => {
    setLoading(true);
    try {
      await socialLogin(provider);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const isSignupFormInvalid =
    !!nameError ||
    !!emailError ||
    !!passwordError ||
    !!confirmPasswordError ||
    !!phoneError ||
    (touchedCountry && !country);

  const countryOptions = useMemo(() => {
    return Object.values(Country);
  }, []);

  return (
    <Card className="mx-auto max-w-sm w-full">
      <CardHeader>
        <CardTitle className="text-2xl">
          {type === "login" ? "Login" : "Sign Up"}
        </CardTitle>
        <CardDescription>
          {type === "login"
            ? "Enter your email below to login to your account"
            : "Enter your information to create an account"}
        </CardDescription>
        {apiError && <p className="text-red-500 text-sm mt-2">{apiError}</p>}
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-4">
          {type === "signup" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  required
                  value={name}
                  onChange={handleNameChange}
                  disabled={loading}
                />
                {nameError && (
                  <p className="text-red-500 text-xs">{nameError}</p>
                )}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  value={email}
                  onChange={handleEmailChange}
                  disabled={loading}
                />
                {emailError && (
                  <p className="text-red-500 text-xs">{emailError}</p>
                )}
              </div>
            </div>
          )}
          {type === "signup" && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1234567890"
                    required
                    value={phone}
                    onChange={handlePhoneChange}
                    disabled={loading}
                  />
                  {phoneError && (
                    <p className="text-red-500 text-xs">{phoneError}</p>
                  )}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="country">Country</Label>
                  <div>
                    <select
                      id="country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      disabled={loading}
                      className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <option value="">Select a country</option>
                      {countryOptions.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                    {!country && (
                      <p className="absolute text-red-500 text-xs mt-1.5">
                        Please select a country
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
          {type === "login" && (
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                value={email}
                onChange={handleEmailChange}
                disabled={loading}
              />
              {emailError && (
                <p className="text-red-500 text-xs">{emailError}</p>
              )}
            </div>
          )}
          <div className="grid gap-2">
            <div className="flex items-center">
              <Label htmlFor="password">Password</Label>
              {type === "login" && (
                <Link
                  href="#"
                  className="ml-auto inline-block text-sm underline"
                >
                  Forgot your password?
                </Link>
              )}
            </div>
            <Input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />
            {type === "signup" && password.length > 0 && (
              <div className="flex w-full h-1.5 bg-gray-200 rounded-full overflow-hidden mt-1">
                <div
                  className={`h-full transition-all duration-300 ${
                    passwordStrength === 5
                      ? "bg-green-500"
                      : passwordStrength === 4
                      ? "bg-blue-500"
                      : passwordStrength === 3
                      ? "bg-yellow-500"
                      : passwordStrength === 2
                      ? "bg-orange-500"
                      : "bg-red-500"
                  }`}
                  style={{ width: `${passwordStrength * 20}%` }}
                />
              </div>
            )}
            {passwordError && type === "signup" && (
              <p className="text-red-500 text-xs mt-1">{passwordError}</p>
            )}
          </div>
          {type === "signup" && (
            <div className="grid gap-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={loading}
              />
              {confirmPasswordError && (
                <p className="text-red-500 text-xs">{confirmPasswordError}</p>
              )}
            </div>
          )}
          <Button
            type="submit"
            className="w-full"
            disabled={
              loading ||
              (type === "signup" ? isSignupFormInvalid : !!emailError)
            }
          >
            {loading
              ? "Loading..."
              : type === "login"
              ? "Login"
              : "Create an account"}
          </Button>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or continue with
              </span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button
              variant="outline"
              className="w-full flex items-center gap-2 text-xs"
              onClick={() => handleSocialLogin("google")}
              disabled={loading}
            >
              <Chrome className="h-5 w-5" />
              Sign in with Google
            </Button>
            <Button
              variant="outline"
              className="w-full flex items-center gap-2 text-xs"
              onClick={() => handleSocialLogin("facebook")}
              disabled={loading}
            >
              <Facebook className="h-5 w-5" />
              Sign in with Facebook
            </Button>
          </div>
        </form>
        <div className="mt-4 text-center text-sm">
          {type === "login" ? (
            <>
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="underline">
                Sign up
              </Link>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <Link href="/login" className="underline">
                Login
              </Link>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
