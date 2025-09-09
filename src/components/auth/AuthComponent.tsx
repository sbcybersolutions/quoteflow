"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Building,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Loader2,
  Zap,
} from "lucide-react";
import { createClient } from "@/lib/supabase";
import { signUp, signIn, signInWithProvider } from "@/lib/auth";

// Auth states
type AuthState = "idle" | "loading" | "success" | "error";

interface AuthComponentProps {
  mode: "login" | "signup" | "onboarding";
  onModeChange?: (mode: "login" | "signup") => void;
}

export default function AuthComponent({
  mode,
  onModeChange,
}: AuthComponentProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    businessName: "",
    legalName: "",
    phone: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [authState, setAuthState] = useState<AuthState>("idle");
  const [error, setError] = useState<string>("");
  const [passwordStrength, setPasswordStrength] = useState<{
    score: number;
    feedback: string;
    color: string;
  }>({ score: 0, feedback: "", color: "gray" });

  // Password strength checker
  useEffect(() => {
    if (formData.password.length === 0) {
      setPasswordStrength({ score: 0, feedback: "", color: "gray" });
      return;
    }

    let score = 0;
    let feedback = "Weak";
    let color = "red";

    if (formData.password.length >= 8) score += 1;
    if (/[A-Z]/.test(formData.password)) score += 1;
    if (/[a-z]/.test(formData.password)) score += 1;
    if (/[0-9]/.test(formData.password)) score += 1;
    if (/[^A-Za-z0-9]/.test(formData.password)) score += 1;

    if (score >= 4) {
      feedback = "Strong";
      color = "green";
    } else if (score >= 3) {
      feedback = "Good";
      color = "yellow";
    } else if (score >= 2) {
      feedback = "Fair";
      color = "orange";
    }

    setPasswordStrength({ score, feedback, color });
  }, [formData.password]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setAuthState("loading");

    try {
      if (mode === "signup") {
        if (formData.password !== formData.confirmPassword) {
          setError("Passwords do not match");
          setAuthState("error");
          return;
        }

        const { data, error } = await signUp(formData.email, formData.password);
        if (error) {
          setError(error.message);
          setAuthState("error");
        } else {
          setAuthState("success");
          // User will receive email to verify account
        }
      } else if (mode === "login") {
        const { data, error } = await signIn(formData.email, formData.password);
        if (error) {
          setError(error.message);
          setAuthState("error");
        } else {
          setAuthState("success");
          router.push("/dashboard");
        }
      }
    } catch (err) {
      setError("An unexpected error occurred");
      setAuthState("error");
    }
  };

  const handleSocialLogin = async (provider: "google" | "github") => {
    try {
      setAuthState("loading");
      const { data, error } = await signInWithProvider(provider);

      if (error) {
        setError(error.message);
        setAuthState("error");
      }
      // Supabase will handle the redirect
    } catch (err) {
      setError("Social login failed");
      setAuthState("error");
    }
  };

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError(""); // Clear errors on input change
  };

  if (mode === "onboarding") {
    return <OnboardingFlow />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo/Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">QuoteFlow</h1>
          <p className="text-gray-600">
            {mode === "login"
              ? "Welcome back!"
              : "Start your freelance journey"}
          </p>
        </div>

        <Card className="border-0 shadow-xl">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-2xl">
              {mode === "login" ? "Sign In" : "Create Account"}
            </CardTitle>
            <CardDescription>
              {mode === "login"
                ? "Enter your email and password to access your account"
                : "Get started with your free account in seconds"}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Error Alert */}
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="w-4 h-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Success State */}
            {authState === "success" && (
              <Alert className="border-green-200 bg-green-50">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  {mode === "login"
                    ? "Welcome back! Redirecting to your dashboard..."
                    : "Account created successfully! Check your email to verify your account."}
                </AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Field */}
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => updateFormData("email", e.target.value)}
                    className="pl-10"
                    required
                    disabled={authState === "loading"}
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder={
                      mode === "login"
                        ? "Enter your password"
                        : "Create a strong password"
                    }
                    value={formData.password}
                    onChange={(e) => updateFormData("password", e.target.value)}
                    className="pl-10 pr-10"
                    required
                    disabled={authState === "loading"}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={authState === "loading"}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>

                {/* Password Strength Indicator (Signup Only) */}
                {mode === "signup" && formData.password && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-600">Password strength</span>
                      <span
                        className={`font-medium ${
                          passwordStrength.color === "green"
                            ? "text-green-600"
                            : passwordStrength.color === "yellow"
                            ? "text-yellow-600"
                            : passwordStrength.color === "orange"
                            ? "text-orange-600"
                            : "text-red-600"
                        }`}
                      >
                        {passwordStrength.feedback}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          passwordStrength.color === "green"
                            ? "bg-green-500"
                            : passwordStrength.color === "yellow"
                            ? "bg-yellow-500"
                            : passwordStrength.color === "orange"
                            ? "bg-orange-500"
                            : "bg-red-500"
                        }`}
                        style={{
                          width: `${(passwordStrength.score / 5) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Confirm Password (Signup Only) */}
              {mode === "signup" && (
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={(e) =>
                        updateFormData("confirmPassword", e.target.value)
                      }
                      className="pl-10"
                      required
                      disabled={authState === "loading"}
                    />
                    {formData.confirmPassword &&
                      formData.password !== formData.confirmPassword && (
                        <div className="absolute right-3 top-3">
                          <AlertCircle className="h-4 w-4 text-red-500" />
                        </div>
                      )}
                  </div>
                  {formData.confirmPassword &&
                    formData.password !== formData.confirmPassword && (
                      <p className="text-sm text-red-600">
                        Passwords don&#39;t match
                      </p>
                    )}
                </div>
              )}

              {/* Forgot Password Link (Login Only) */}
              {mode === "login" && (
                <div className="text-right">
                  <Button variant="link" className="h-auto p-0 text-sm">
                    Forgot your password?
                  </Button>
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full"
                disabled={
                  authState === "loading" ||
                  (mode === "signup" &&
                    formData.password !== formData.confirmPassword)
                }
              >
                {authState === "loading" ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    {mode === "login" ? "Signing In..." : "Creating Account..."}
                  </>
                ) : (
                  <>
                    {mode === "login" ? "Sign In" : "Create Account"}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <Separator className="w-full" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-gray-500">
                    Or continue with
                  </span>
                </div>
              </div>

              {/* Social Login */}
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  type="button"
                  disabled={authState === "loading"}
                  onClick={() => handleSocialLogin("google")}
                >
                  <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="currentColor"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Google
                </Button>
                <Button
                  variant="outline"
                  type="button"
                  disabled={authState === "loading"}
                  onClick={() => handleSocialLogin("github")}
                >
                  <svg
                    className="w-4 h-4 mr-2"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.024-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.748.25.299.285.56.215.869-.402 1.672-.402 1.672-.402 1.672-.215.889-.83.889-1.26.64-1.402-.669-2.278-2.765-2.278-4.448 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.357-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624.001 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.017.001z" />
                  </svg>
                  GitHub
                </Button>
              </div>
            </form>

            {/* Mode Toggle */}
            <div className="text-center pt-4 border-t">
              <p className="text-sm text-gray-600">
                {mode === "login"
                  ? "Don't have an account?"
                  : "Already have an account?"}{" "}
                <Button
                  variant="link"
                  className="h-auto p-0 font-semibold"
                  onClick={() =>
                    onModeChange?.(mode === "login" ? "signup" : "login")
                  }
                  disabled={authState === "loading"}
                >
                  {mode === "login" ? "Sign up" : "Sign in"}
                </Button>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Trust Indicators */}
        <div className="text-center mt-6 space-y-2">
          <p className="text-xs text-gray-500">
            Trusted by 10,000+ freelancers worldwide
          </p>
          <div className="flex justify-center items-center space-x-4 text-gray-400">
            <div className="flex items-center text-xs">
              <CheckCircle className="w-3 h-3 mr-1" />
              <span>256-bit SSL</span>
            </div>
            <div className="flex items-center text-xs">
              <CheckCircle className="w-3 h-3 mr-1" />
              <span>GDPR Compliant</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Onboarding Flow Component (simplified for now)
function OnboardingFlow() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    businessName: "",
    legalName: "",
    phone: "",
    businessType: "",
    primaryServices: [] as string[],
    defaultCurrency: "USD",
    timezone: "UTC",
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <CardTitle>Welcome to QuoteFlow!</CardTitle>
          <CardDescription>Let&#39;s set up your account</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-center text-gray-600">
            Onboarding flow coming soon...
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
