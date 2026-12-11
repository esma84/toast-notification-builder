import type { Preset } from "@/types";
import { createToastConfig } from "./defaults";

export const BUILT_IN_PRESETS: Preset[] = [
  {
    id: "builtin-success",
    name: "Success",
    builtIn: true,
    createdAt: 0,
    config: createToastConfig("success"),
  },
  {
    id: "builtin-error",
    name: "Error",
    builtIn: true,
    createdAt: 0,
    config: createToastConfig("error", {
      title: "Error",
      message: "Something went wrong.",
    }),
  },
  {
    id: "builtin-warning",
    name: "Warning",
    builtIn: true,
    createdAt: 0,
    config: createToastConfig("warning", {
      title: "Warning",
      message: "Please check your input.",
    }),
  },
  {
    id: "builtin-info",
    name: "Info",
    builtIn: true,
    createdAt: 0,
    config: createToastConfig("info", {
      title: "Info",
      message: "A new update is available.",
    }),
  },
];
