import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
	LabeledField,
	QuantityField,
	TextField,
} from "@shiron/ui/components/ui/labeled-field";

describe("LabeledField", () => {
	it("names and describes the control it renders", () => {
		render(
			<LabeledField label="Printer" description="Shown in the monitor.">
				{(id, descriptionId) => (
					<input id={id} aria-describedby={descriptionId} />
				)}
			</LabeledField>,
		);
		expect(
			screen.getByRole("textbox", { name: "Printer" }),
		).toHaveAccessibleDescription("Shown in the monitor.");
	});

	it("keeps a hidden label as the accessible name", () => {
		render(
			<LabeledField label="Mass" labelHidden>
				{(id, descriptionId) => (
					<input id={id} aria-describedby={descriptionId} />
				)}
			</LabeledField>,
		);
		const input = screen.getByRole("textbox", { name: "Mass" });
		expect(input).not.toHaveAttribute("aria-describedby");
		expect(screen.getByText("Mass")).toHaveClass("sr-only");
	});
});

describe("TextField", () => {
	it("reports the raw content", async () => {
		const user = userEvent.setup();
		const onChange = vi.fn<(value: string) => void>();
		function Controlled() {
			const [value, setValue] = useState("");
			return (
				<TextField
					label="Name"
					value={value}
					onChange={(next) => {
						setValue(next);
						onChange(next);
					}}
				/>
			);
		}
		render(<Controlled />);
		await user.type(screen.getByRole("textbox", { name: "Name" }), " PLA ");
		expect(onChange).toHaveBeenLastCalledWith(" PLA ");
	});
});

describe("QuantityField", () => {
	it("shows the unit next to a non-negative number", () => {
		render(
			<QuantityField label="Mass" unit="g" value="12.5" onChange={() => {}} />,
		);
		const input = screen.getByRole("spinbutton", { name: "Mass" });
		expect(input).toHaveValue(12.5);
		expect(input).toHaveAttribute("min", "0");
		expect(screen.getByText("g")).toBeInTheDocument();
	});

	it("explains a disabled field on keyboard focus", async () => {
		const user = userEvent.setup();
		render(
			<QuantityField
				label="Energy cost"
				unit="kWh"
				value=""
				onChange={() => {}}
				disabled
				disabledReason="Enter energy consumption first."
			/>,
		);
		await user.tab();
		expect(await screen.findByRole("tooltip")).toHaveTextContent(
			"Enter energy consumption first.",
		);
		expect(
			screen.getByRole("spinbutton", { name: "Energy cost" }),
		).toBeDisabled();
	});

	it("keeps an enabled field free of the explanation", () => {
		render(
			<QuantityField
				label="Mass"
				unit="g"
				value=""
				onChange={() => {}}
				disabledReason="Select a spool."
			/>,
		);
		expect(
			screen.queryByRole("group", { name: "Select a spool." }),
		).not.toBeInTheDocument();
	});
});
