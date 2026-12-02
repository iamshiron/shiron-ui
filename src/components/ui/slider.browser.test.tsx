import { render } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { cdp, page, userEvent } from "vitest/browser";
import type { CDPSession } from "@vitest/browser-playwright";
import { Slider } from "@shiron/ui/components/ui/slider";
import "@shiron/ui/styles/globals.css";

function ControlledSlider() {
	const [value, setValue] = useState([50]);
	return (
		<>
			<span id="comparison-label">Comparison wipe</span>
			<Slider
				value={value}
				onValueChange={setValue}
				step={10}
				thumbProps={[{ "aria-labelledby": "comparison-label" }]}
			/>
		</>
	);
}

describe("Slider browser accessibility", () => {
	it("exposes the focused thumb name in Chromium's accessibility tree and handles keys", async () => {
		render(<ControlledSlider />);
		const thumb = page.getByRole("slider", { name: "Comparison wipe" });
		await userEvent.tab();
		await expect.element(thumb).toHaveFocus();
		const session: CDPSession = cdp();
		const { frameTree } = await session.send("Page.getFrameTree");
		const frame = frameTree.childFrames?.find(
			(child) => child.frame.url === window.location.href,
		);
		if (!frame) {
			throw new Error("Could not locate the Vitest test frame");
		}
		const { nodes } = await session.send("Accessibility.getFullAXTree", {
			frameId: frame.frame.id,
		});
		const slider = nodes.find(
			(node) => node.role?.value === "slider" && !node.ignored,
		);
		expect(slider?.name?.value).toBe("Comparison wipe");
		expect(
			slider?.properties?.find((property) => property.name === "focused")?.value
				.value,
		).toBe(true);
		for (const [key, value] of [
			["{ArrowRight}", 60],
			["{ArrowLeft}", 50],
			["{Home}", 0],
			["{End}", 100],
		] as const) {
			await userEvent.keyboard(key);
			await expect
				.element(thumb)
				.toHaveAttribute("aria-valuenow", String(value));
		}
	});
});
