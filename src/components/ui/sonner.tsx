import { useTheme as useProvidedTheme } from "next-themes";
import { Toaster as Sonner, type ToasterProps } from "sonner";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { CloseCircleIcon } from "@solar-icons/react/linear/close-circle";
import { DangerTriangleIcon } from "@solar-icons/react/linear/danger-triangle";
import { InfoCircleIcon } from "@solar-icons/react/linear/info-circle";
import { RefreshIcon } from "@solar-icons/react/linear/refresh";

import { useTheme } from "@shiron/ui/hooks/use-theme";
import { themeMode } from "@shiron/ui/lib/themes";

/**
 * The light/dark mode sonner needs for the active theme. Reads next-themes when
 * a ThemeProvider is mounted (its default context has no theme) and otherwise
 * the standalone `useTheme` store, so toasts follow the selected theme either way.
 */
function useToasterTheme(): NonNullable<ToasterProps["theme"]> {
	const { theme: provided } = useProvidedTheme();
	const { theme: standalone } = useTheme();
	const theme = provided ?? standalone;
	// Named themes (e.g. "amethyst") resolve to their light/dark mode.
	return theme === "system" ? "system" : themeMode(theme);
}

const Toaster = (props: ToasterProps) => {
	const mode = useToasterTheme();

	return (
		<Sonner
			theme={mode}
			className="toaster group"
			icons={{
				success: <CheckCircleIcon className="size-4" />,
				info: <InfoCircleIcon className="size-4" />,
				warning: <DangerTriangleIcon className="size-4" />,
				error: <CloseCircleIcon className="size-4" />,
				loading: <RefreshIcon className="size-4 animate-spin" />,
			}}
			style={
				{
					"--normal-bg": "color-mix(in oklab, var(--popover) 85%, transparent)",
					"--normal-text": "var(--popover-foreground)",
					"--normal-border": "var(--border)",
					"--border-radius": "var(--radius)",
				} as React.CSSProperties
			}
			toastOptions={{
				classNames: {
					toast:
						"cn-toast backdrop-blur-2xl backdrop-saturate-150 shadow-[0_12px_40px_-12px_rgba(8,4,20,0.55)]",
				},
			}}
			{...props}
		/>
	);
};

export { Toaster };
