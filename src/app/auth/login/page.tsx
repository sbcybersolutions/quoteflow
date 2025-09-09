"use client";

import { useState } from "react";
import AuthComponent from "@/components/auth/AuthComponent";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");

  return <AuthComponent mode={mode} onModeChange={setMode} />;
}
