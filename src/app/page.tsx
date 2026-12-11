import { ConfigurationPanel } from "@/components/configuration";
import { PresetsPanel } from "@/components/presets";
import { PreviewPanel } from "@/components/preview";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Toast Notification Builder
        </h1>
        <p className="mt-2 text-slate-600">
          Design, preview and save custom toast notifications.
        </p>
      </header>

      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
        <ConfigurationPanel />

        <div className="flex flex-col gap-6">
          <PreviewPanel />
          <PresetsPanel />
        </div>
      </div>
    </main>
  );
}
