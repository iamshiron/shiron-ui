"use client";

import * as React from "react";
import { Slider as SliderPrimitive } from "radix-ui";

import { cn } from "@shiron/ui/lib/utils";

type SliderThumbProps = Pick<
	React.ComponentProps<typeof SliderPrimitive.Thumb>,
	"aria-label" | "aria-labelledby" | "aria-valuetext"
>;

type SliderProps = React.ComponentProps<typeof SliderPrimitive.Root> & {
	/** Accessibility attributes for each thumb, in value order. */
	thumbProps?: readonly SliderThumbProps[];
};

function Slider({
	className,
	defaultValue,
	value,
	min = 0,
	max = 100,
	thumbProps,
	...props
}: SliderProps) {
	const values = React.useMemo(
		() =>
			Array.isArray(value)
				? value
				: Array.isArray(defaultValue)
					? defaultValue
					: [min, max],
		[value, defaultValue, min, max],
	);

	return (
		<SliderPrimitive.Root
			data-slot="slider"
			defaultValue={defaultValue}
			value={value}
			min={min}
			max={max}
			className={cn(
				"relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-auto data-vertical:flex-col",
				className,
			)}
			{...props}
		>
			<SliderPrimitive.Track
				data-slot="slider-track"
				className="relative grow overflow-hidden rounded-md bg-foreground/15 data-horizontal:h-3 data-horizontal:w-full data-vertical:h-full data-vertical:w-3"
			>
				<SliderPrimitive.Range
					data-slot="slider-range"
					className="absolute honami-grad select-none data-horizontal:h-full data-vertical:w-full"
				/>
			</SliderPrimitive.Track>
			{Array.from({ length: values.length }, (_, index) => (
				<SliderPrimitive.Thumb
					data-slot="slider-thumb"
					key={index}
					className="block size-4 shrink-0 rounded-md border border-primary bg-white shadow-sm ring-ring/30 transition-colors select-none hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
					{...thumbProps?.[index]}
				/>
			))}
		</SliderPrimitive.Root>
	);
}

export { Slider, type SliderProps, type SliderThumbProps };
