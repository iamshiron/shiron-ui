import {
	QuantityField,
	TextField,
} from "@shiron/ui/components/ui/labeled-field";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

const meta = {
	title: "Forms & inputs/Labeled field",
	component: TextField,
	tags: ["autodocs"],
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
	args: { label: "Name", value: "", onChange: () => {} },
	render: function Render(args) {
		const [value, setValue] = useState(args.value);
		return (
			<div className="w-72">
				<TextField {...args} value={value} onChange={setValue} />
			</div>
		);
	},
};

export const Quantity: Story = {
	args: { label: "Mass", value: "1000", onChange: () => {} },
	render: function Render(args) {
		const [value, setValue] = useState(args.value);
		return (
			<div className="w-72">
				<QuantityField
					{...args}
					unit="g"
					description="Net weight without the spool."
					value={value}
					onChange={setValue}
				/>
			</div>
		);
	},
};

export const DisabledWithReason: Story = {
	args: {
		label: "Energy cost",
		value: "",
		onChange: () => {},
		disabled: true,
		disabledReason: "Enter energy consumption first.",
	},
	render: (args) => (
		<div className="w-72">
			<QuantityField {...args} unit="kWh" />
		</div>
	),
};
