import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { EssentialsShowcase } from "../../demo/src/components/EssentialsShowcase";
import { formsGroup } from "../../demo/src/registry/forms";

describe("Slider demo examples", () => {
	it("labels repeated essentials independently and updates spoken volume", async () => {
		const user = userEvent.setup();
		render(
			<>
				<EssentialsShowcase />
				<EssentialsShowcase />
			</>,
		);
		const [first, second] = screen.getAllByRole("slider", { name: "Volume" });
		expect(first.getAttribute("aria-labelledby")).not.toBe(
			second.getAttribute("aria-labelledby"),
		);
		expect(first).toHaveAttribute("aria-valuetext", "62 percent");
		first.focus();
		await user.keyboard("{ArrowRight}");
		expect(first).toHaveAttribute("aria-valuetext", "63 percent");
		expect(second).toHaveAttribute("aria-valuetext", "62 percent");
		const emails = screen.getAllByRole("textbox", { name: "Email" });
		expect(emails[0].id).not.toBe(emails[1].id);
	});

	it("provides a named, interactive registry preview and matching sample", async () => {
		const user = userEvent.setup();
		const demo = formsGroup.demos.find((entry) => entry.id === "slider");
		if (!demo) {
			throw new Error("Slider demo is missing");
		}
		render(demo.render("default"));
		const thumb = screen.getByRole("slider", { name: "Volume" });
		thumb.focus();
		await user.keyboard("{End}");
		expect(thumb).toHaveAttribute("aria-valuenow", "100");
		expect(thumb).toHaveAttribute("aria-valuetext", "100 percent");
		expect(demo.code("default")).toContain('"aria-label": "Volume"');
		expect(demo.code("default")).toContain(
			'"aria-valuetext": `${volume[0]} percent`',
		);
	});
});
