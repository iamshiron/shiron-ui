import { Slider } from "@shiron/ui/components/ui/slider";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useId, useState } from "react";

const meta = {
	title: "Forms & inputs/Slider",
	component: Slider,
	tags: ["autodocs"],
	argTypes: {
		max: { control: "number" },
		step: { control: "number" },
		disabled: { control: "boolean" },
		thumbProps: {
			control: "object",
			description:
				"Accessibility attributes for each focusable thumb, in value order: aria-label, aria-labelledby, and aria-valuetext. Root labels are not forwarded to thumbs. Missing entries retain Radix defaults; extra entries are ignored.",
		},
	},
	args: {
		max: 100,
		step: 1,
		disabled: false,
	},
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
	render: (args) => (
		<div className="w-72">
			<Slider
				defaultValue={[50]}
				thumbProps={[{ "aria-label": "Value" }]}
				{...args}
			/>
		</div>
	),
};

export const Range: Story = {
	render: (args) => (
		<div className="w-72">
			<Slider
				defaultValue={[25, 75]}
				thumbProps={[
					{ "aria-label": "Minimum value" },
					{ "aria-label": "Maximum value" },
				]}
				{...args}
			/>
		</div>
	),
};

export const VisibleLabel: Story = {
	render: function VisibleLabelExample(args) {
		const labelId = useId();
		const [value, setValue] = useState([50]);
		return (
			<div className="w-72">
				<span id={labelId}>Comparison wipe</span>
				<Slider
					value={value}
					onValueChange={setValue}
					thumbProps={[
						{
							"aria-labelledby": labelId,
							"aria-valuetext": `${value[0]} percent`,
						},
					]}
					{...args}
				/>
			</div>
		);
	},
};

export const Disabled: Story = {
	args: { disabled: true },
	render: (args) => (
		<div className="w-72">
			<Slider
				defaultValue={[50]}
				thumbProps={[{ "aria-label": "Value" }]}
				{...args}
			/>
		</div>
	),
};
