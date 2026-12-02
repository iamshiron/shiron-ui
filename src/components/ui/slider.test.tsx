import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Slider } from "@shiron/ui/components/ui/slider";

describe("Slider", () => {
	it("names the focusable thumb and updates controlled values with the keyboard", async () => {
		const user = userEvent.setup();
		const onValueChange = vi.fn<(value: number[]) => void>();
		function ControlledSlider() {
			const [value, setValue] = useState([50]);
			return (
				<Slider
					value={value}
					step={10}
					thumbProps={[{ "aria-label": "Comparison wipe" }]}
					onValueChange={(next) => {
						setValue(next);
						onValueChange(next);
					}}
				/>
			);
		}
		render(<ControlledSlider />);
		const thumb = screen.getByRole("slider", { name: "Comparison wipe" });
		await user.tab();
		expect(thumb).toHaveFocus();
		for (const [key, value] of [
			["{ArrowRight}", 60],
			["{ArrowLeft}", 50],
			["{Home}", 0],
			["{End}", 100],
		] as const) {
			await user.keyboard(key);
			expect(thumb).toHaveAttribute("aria-valuenow", String(value));
			expect(onValueChange).toHaveBeenLastCalledWith([value]);
		}
	});

	it("resolves visible labels and value text on each range thumb", () => {
		render(
			<>
				<span id="lower">Minimum price</span>
				<span id="upper">Maximum price</span>
				<Slider
					defaultValue={[25, 75]}
					thumbProps={[
						{
							"aria-labelledby": "lower",
							"aria-label": "Fallback",
							"aria-valuetext": "$25",
						},
						{ "aria-labelledby": "upper", "aria-valuetext": "$75" },
					]}
				/>
			</>,
		);
		expect(
			screen.getByRole("slider", { name: "Minimum price" }),
		).toHaveAttribute("aria-valuetext", "$25");
		expect(
			screen.getByRole("slider", { name: "Maximum price" }),
		).toHaveAttribute("aria-valuetext", "$75");
	});

	it("keeps root attributes, events and ref separate from thumb attributes", async () => {
		const user = userEvent.setup();
		const ref = createRef<HTMLSpanElement>();
		const onFocus = vi.fn<() => void>();
		render(
			<Slider
				ref={ref}
				id="wipe"
				className="caller-class"
				aria-label="Root label"
				aria-labelledby="root-label"
				defaultValue={[50]}
				onFocus={onFocus}
				thumbProps={[{ "aria-label": "Thumb label" }]}
			/>,
		);
		expect(ref.current).toHaveAttribute("id", "wipe");
		expect(ref.current).toHaveAttribute("aria-label", "Root label");
		expect(ref.current).toHaveAttribute("aria-labelledby", "root-label");
		expect(ref.current).toHaveClass("caller-class");
		expect(ref.current).not.toHaveAttribute("thumbProps");
		await user.tab();
		expect(screen.getByRole("slider", { name: "Thumb label" })).toHaveFocus();
		expect(onFocus).toHaveBeenCalledOnce();
	});

	it("supports changing thumb counts and missing or extra attribute entries", () => {
		const { rerender } = render(
			<Slider value={[25]} thumbProps={[{ "aria-label": "First" }]} />,
		);
		rerender(
			<Slider
				value={[25, 50, 75]}
				thumbProps={[{ "aria-label": "First" }, { "aria-label": "Second" }]}
			/>,
		);
		expect(screen.getAllByRole("slider")).toHaveLength(3);
		expect(screen.getByRole("slider", { name: "Second" })).toHaveAttribute(
			"aria-valuenow",
			"50",
		);
		rerender(
			<Slider
				value={[25]}
				thumbProps={[{ "aria-label": "First" }, { "aria-label": "Unused" }]}
			/>,
		);
		expect(screen.getAllByRole("slider")).toHaveLength(1);
		expect(
			screen.queryByRole("slider", { name: "Unused" }),
		).not.toBeInTheDocument();
	});

	it("preserves disabled behavior for labeled thumbs", async () => {
		const user = userEvent.setup();
		const onValueChange = vi.fn<(value: number[]) => void>();
		render(
			<Slider
				disabled
				defaultValue={[50]}
				onValueChange={onValueChange}
				thumbProps={[{ "aria-label": "Comparison wipe" }]}
			/>,
		);
		const thumb = screen.getByRole("slider", { name: "Comparison wipe" });
		expect(thumb).toHaveAttribute("data-disabled");
		await user.tab();
		expect(thumb).not.toHaveFocus();
		await user.keyboard("{ArrowRight}{Home}{End}");
		expect(onValueChange).not.toHaveBeenCalled();
		expect(thumb).toHaveAttribute("aria-valuenow", "50");
	});

	it("leaves all Honami classes unchanged when labeling thumbs", () => {
		const { container, rerender } = render(<Slider defaultValue={[50]} />);
		const classes = () =>
			Array.from(container.querySelectorAll("[data-slot]"), (element) => [
				element.getAttribute("data-slot"),
				element.className,
			]);
		const original = classes();
		rerender(
			<Slider
				defaultValue={[50]}
				thumbProps={[{ "aria-label": "Comparison wipe" }]}
			/>,
		);
		expect(classes()).toEqual(original);
	});

	it("marks the track horizontal so data-horizontal:h-3 applies", () => {
		const { container } = render(<Slider defaultValue={[50]} />);
		const track = container.querySelector('[data-slot="slider-track"]');

		// The track height comes from `data-horizontal:h-3`, keyed on
		// [data-orientation="horizontal"].
		expect(track).toHaveAttribute("data-orientation", "horizontal");
	});

	it("switches the orientation attribute when vertical", () => {
		const { container } = render(
			<Slider defaultValue={[50]} orientation="vertical" />,
		);
		const track = container.querySelector('[data-slot="slider-track"]');

		expect(track).toHaveAttribute("data-orientation", "vertical");
	});

	it("renders a single thumb for a single value", () => {
		render(<Slider defaultValue={[25]} />);
		expect(screen.getAllByRole("slider")).toHaveLength(1);
	});

	it("renders one thumb per value for a range", () => {
		render(<Slider value={[25, 75]} />);
		expect(screen.getAllByRole("slider")).toHaveLength(2);
	});

	it("exposes value bounds on the thumb", () => {
		render(<Slider defaultValue={[40]} min={0} max={100} />);
		const thumb = screen.getByRole("slider");

		expect(thumb).toHaveAttribute("aria-valuemin", "0");
		expect(thumb).toHaveAttribute("aria-valuemax", "100");
		expect(thumb).toHaveAttribute("aria-valuenow", "40");
	});
});
