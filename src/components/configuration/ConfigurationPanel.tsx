"use client";

import { useToast } from "@/hooks";
import { Card, Checkbox, ColorField, TextInput } from "@/components/ui";
import { AnimationSelector } from "./AnimationSelector";
import { BorderRadiusControl } from "./BorderRadiusControl";
import { DurationControl } from "./DurationControl";
import { PositionSelector } from "./PositionSelector";
import { TypeSelector } from "./TypeSelector";

export function ConfigurationPanel() {
  const { config, updateConfig, setType } = useToast();

  return (
    <Card title="Configure Toast" description="Customize how your toast looks and behaves.">
      <div className="space-y-5">
        <div>
          <span className="mb-1.5 block text-sm font-medium text-slate-700">Type</span>
          <TypeSelector value={config.type} onChange={setType} />
        </div>

        <TextInput
          label="Title"
          value={config.title}
          placeholder="Enter a title"
          onChange={(title) => updateConfig({ title })}
        />

        <TextInput
          label="Description"
          value={config.message}
          placeholder="Enter a description"
          onChange={(message) => updateConfig({ message })}
        />

        <div>
          <span className="mb-1.5 block text-sm font-medium text-slate-700">Position</span>
          <PositionSelector
            value={config.position}
            onChange={(position) => updateConfig({ position })}
          />
        </div>

        <div>
          <span className="mb-1.5 block text-sm font-medium text-slate-700">Animation</span>
          <AnimationSelector
            value={config.animation}
            onChange={(animation) => updateConfig({ animation })}
          />
        </div>

        <DurationControl
          value={config.duration}
          onChange={(duration) => updateConfig({ duration })}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <ColorField
            label="Background color"
            value={config.backgroundColor}
            onChange={(backgroundColor) => updateConfig({ backgroundColor })}
          />
          <ColorField
            label="Text color"
            value={config.textColor}
            onChange={(textColor) => updateConfig({ textColor })}
          />
        </div>

        <BorderRadiusControl
          value={config.borderRadius}
          onChange={(borderRadius) => updateConfig({ borderRadius })}
        />

        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <Checkbox
            label="Show icon"
            checked={config.showIcon}
            onChange={(showIcon) => updateConfig({ showIcon })}
          />
          <Checkbox
            label="Show close button"
            checked={config.showCloseButton}
            onChange={(showCloseButton) => updateConfig({ showCloseButton })}
          />
          <Checkbox
            label="Show progress bar"
            checked={config.showProgressBar}
            onChange={(showProgressBar) => updateConfig({ showProgressBar })}
          />
        </div>
      </div>
    </Card>
  );
}
