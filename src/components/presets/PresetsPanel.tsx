"use client";

import { Button, Card } from "@/components/ui";
import { usePresets } from "@/hooks";
import { PresetList } from "./PresetList";
import { SavePresetForm } from "./SavePresetForm";

export function PresetsPanel() {
  const { presets, selected, selectedId, setSelectedId, savePreset, loadSelected, deleteSelected } =
    usePresets();

  return (
    <Card title="Presets" compact>
      <div className="space-y-3">
        <SavePresetForm onSave={savePreset} />

        <PresetList presets={presets} selectedId={selectedId} onSelect={setSelectedId} />

        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="sm"
            className="flex-1"
            disabled={!selected}
            onClick={loadSelected}
          >
            Load
          </Button>
          <Button
            variant="danger"
            size="sm"
            className="flex-1"
            disabled={!selected || selected.builtIn}
            onClick={deleteSelected}
          >
            Delete
          </Button>
        </div>
      </div>
    </Card>
  );
}
