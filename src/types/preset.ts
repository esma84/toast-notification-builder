import type { ToastConfig } from "./config";

export interface Preset {
  id: string;
  name: string;
  config: ToastConfig;
  /** True for built-in presets that cannot be deleted. */
  builtIn?: boolean;
  createdAt: number;
}
