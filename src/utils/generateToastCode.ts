import { DEFAULT_BORDER_RADIUS } from "@/constants";
import type { ToastAnimation, ToastConfig, ToastPosition, ToastType } from "@/types";

/** The public props of `<Toast />` (see components/ui/toast.tsx) that the builder controls. */
export interface ToastSnippetProps {
  title: string;
  description: string;
  variant: ToastType;
  position: ToastPosition;
  duration: number;
  animation: ToastAnimation;
  showProgress: boolean;
  showIcon: boolean;
  dismissible: boolean;
  style: {
    backgroundColor: string;
    color: string;
    borderRadius: number;
  };
}

/** Maps the builder's state to `<Toast />` props. Used by both the preview and Copy Code. */
export function toToastProps(config: ToastConfig): ToastSnippetProps {
  return {
    title: config.title,
    description: config.message,
    variant: config.type,
    position: config.position,
    duration: config.duration,
    animation: config.animation,
    showProgress: config.showProgressBar,
    showIcon: config.showIcon,
    dismissible: config.showCloseButton,
    style: {
      backgroundColor: config.backgroundColor,
      color: config.textColor,
      borderRadius: config.borderRadius,
    },
  };
}

/** A JSX attribute value for a string: a plain quoted string when safe, otherwise an expression. */
function jsxString(value: string): string {
  return /^[^"\\&<>{}\r\n]*$/.test(value) ? `"${value}"` : `{${JSON.stringify(value)}}`;
}

/**
 * Generates the import and `<Toast />` usage for the given config, e.g.
 *
 *   import { Toast } from "@/components/ui/toast";
 *
 *   <Toast title="Success" ... />
 */
export function generateToastCode(config: ToastConfig): string {
  const props = toToastProps(config);

  const style = [
    `    backgroundColor: ${JSON.stringify(props.style.backgroundColor)},`,
    `    color: ${JSON.stringify(props.style.color)},`,
    // The component's default radius is implied, so only a custom one is emitted.
    ...(props.style.borderRadius !== DEFAULT_BORDER_RADIUS
      ? [`    borderRadius: ${props.style.borderRadius},`]
      : []),
  ];

  return [
    'import { Toast } from "@/components/ui/toast";',
    "",
    "<Toast",
    `  title=${jsxString(props.title)}`,
    `  description=${jsxString(props.description)}`,
    `  variant=${jsxString(props.variant)}`,
    `  position=${jsxString(props.position)}`,
    `  duration={${props.duration}}`,
    `  animation=${jsxString(props.animation)}`,
    `  showProgress={${props.showProgress}}`,
    `  showIcon={${props.showIcon}}`,
    `  dismissible={${props.dismissible}}`,
    "  style={{",
    ...style,
    "  }}",
    "/>",
    "",
  ].join("\n");
}
