import { Badge } from "@shiron/ui/components/ui/badge";
import { Button } from "@shiron/ui/components/ui/button";
import { Input } from "@shiron/ui/components/ui/input";
import { Label } from "@shiron/ui/components/ui/label";
import { Slider } from "@shiron/ui/components/ui/slider";
import { cn } from "@shiron/ui/lib/utils";
import { useId, useState } from "react";

/**
 * The minimal essentials — a heading, paragraph, buttons, a slider and a text
 * box. Rendered on the landing page and, in isolation, on the screenshot page
 * used to capture every theme for the README.
 */
export function EssentialsShowcase({ className }: { className?: string }) {
	const volumeLabelId = useId();
	const emailId = useId();
	const [volume, setVolume] = useState([62]);
	return (
		<div
			className={cn(
				"flex w-full max-w-md flex-col gap-5 rounded-xl border border-border bg-card/60 p-6 backdrop-blur-sm",
				className,
			)}
		>
			<div className="flex flex-col gap-1.5">
				<div className="flex items-center gap-2">
					<h3 className="font-heading font-semibold text-xl tracking-tight">
						Honami UI
					</h3>
					<Badge>v0.0.1</Badge>
				</div>
				<p className="text-muted-foreground text-sm leading-relaxed">
					A glassmorphic take on shadcn/ui with gradient accents. Every control
					is themeable through a single token layer.
				</p>
			</div>

			<div className="flex flex-wrap items-center gap-2">
				<Button>Primary</Button>
				<Button variant="secondary">Secondary</Button>
				<Button variant="outline">Outline</Button>
				<Button variant="ghost">Ghost</Button>
			</div>

			<div className="flex flex-col gap-2">
				<Label id={volumeLabelId}>Volume</Label>
				<Slider
					value={volume}
					onValueChange={setVolume}
					max={100}
					step={1}
					thumbProps={[
						{
							"aria-labelledby": volumeLabelId,
							"aria-valuetext": `${volume[0]} percent`,
						},
					]}
				/>
			</div>

			<div className="flex flex-col gap-2">
				<Label htmlFor={emailId}>Email</Label>
				<Input id={emailId} placeholder="you@example.com" />
			</div>
		</div>
	);
}
