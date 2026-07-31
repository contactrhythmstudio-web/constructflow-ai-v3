"use client";

import { useState, useCallback } from "react";
import type { ToastMessage } from "@/components/ui";

let toastId = 0;

export function useToasts() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const push = useCallback(
    (
      title: string,
      description?: string,
      type: "success" | "error" | "info" = "success"
    ) => {
      const id = ++toastId;
      setToasts((prev) => [...prev, { id, title, description, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    },
    []
  );

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { toasts, push, dismiss };
}
