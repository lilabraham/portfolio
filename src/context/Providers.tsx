"use client";

import { CommandPaletteProvider } from "./CommandPaletteContext";
import { ToastProvider } from "./ToastContext";
import { SoundProvider } from "@/features/sound/SoundSwitch";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <CommandPaletteProvider>
        <SoundProvider>{children}</SoundProvider>
      </CommandPaletteProvider>
    </ToastProvider>
  );
}
