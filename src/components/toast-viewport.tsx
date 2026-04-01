"use client";

import { useEffect, useState } from "react";

type ToastItem = {
  id: number;
  message: string;
};

export function ToastViewport() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    function handleToast(event: Event) {
      const nextMessage =
        (event as CustomEvent<{ message?: string }>).detail?.message ?? "Saved";
      const id = Date.now();

      setToasts((current) => [...current, { id, message: nextMessage }]);

      window.setTimeout(() => {
        setToasts((current) => current.filter((toast) => toast.id !== id));
      }, 2400);
    }

    window.addEventListener("priceroo-toast", handleToast);
    return () => window.removeEventListener("priceroo-toast", handleToast);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-5 z-50 mx-auto flex w-full max-w-md flex-col gap-3 px-4">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="rounded-full border border-emerald-200 bg-white/95 px-4 py-3 text-sm font-semibold text-emerald-950 shadow-lg shadow-emerald-100/60 backdrop-blur"
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}
