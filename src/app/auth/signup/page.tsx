"use client";

import { useState } from "react";
import AuthComponent from "@/components/auth/AuthComponent";

export default function SignupPage() {
  const [mode, setMode] = useState<"login" | "signup">("signup");

  return <AuthComponent mode={mode} onModeChange={setMode} />;
}
