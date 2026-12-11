"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/ui";

interface SavePresetFormProps {
  /** Returns true when the preset was saved. */
  onSave: (name: string) => boolean;
}

export function SavePresetForm({ onSave }: SavePresetFormProps) {
  const [name, setName] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (onSave(name)) setName("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Preset name"
        aria-label="Preset name"
        className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
      />
      <Button type="submit" size="sm" disabled={!name.trim()}>
        Save
      </Button>
    </form>
  );
}
