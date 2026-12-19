"use client";

import { useToast } from "@/context/ToastContext";
import { profile } from "@/lib/data/profile";

export default function CopyEmailButton() {
  const { showToast } = useToast();
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      showToast("Email address copied.");
    } catch {
      showToast("Copy this address manually: " + profile.email);
    }
  }
  return <button type="button" className="action" onClick={copy}>Copy email</button>;
}
