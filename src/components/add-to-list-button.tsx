"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { showToast } from "@/lib/toast";
import { cn } from "@/lib/utils";

export function AddToListButton({
  groceryItemId,
  compact = false,
}: {
  groceryItemId: string;
  compact?: boolean;
}) {
  const [isSaving, setIsSaving] = useState(false);

  async function handleClick() {
    try {
      setIsSaving(true);

      const response = await fetch("/api/shopping-list", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ groceryItemId }),
      });

      if (!response.ok) {
        throw new Error("Unable to add item");
      }

      showToast("Added to shopping list");
    } catch {
      showToast("Could not add item right now");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isSaving}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-wait disabled:opacity-70",
        compact ? "px-3 py-2" : "px-4 py-2.5",
      )}
    >
      <Plus className="h-4 w-4" />
      {isSaving ? "Adding..." : compact ? "Add" : "Add to list"}
    </button>
  );
}
