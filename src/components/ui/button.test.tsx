import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button, buttonVariants } from "@shiron/ui/components/ui/button";

describe("buttonVariants", () => {
	it("emits a solid accent fill for the default variant", () => {
		expect(buttonVariants({ variant: "default" })).toContain("bg-primary");
		expect(buttonVariants({ variant: "default" })).toContain(
			"text-primary-foreground",
		);
	});

	it("applies the requested size", () => {
		expect(buttonVariants({ size: "lg" })).toContain("h-8");
	});

	it("falls back to default variant + size when unspecified", () => {
		expect(buttonVariants()).toBe(
			buttonVariants({ variant: "default", size: "default" }),
		);
	});
});

describe("Button", () => {
	it("explains a disabled action on keyboard focus without enabling it", async () => {
		const user = userEvent.setup();
		const onClick = vi.fn();
		render(
			<Button disabled disabledReason="Save changes first." onClick={onClick}>
				Build
			</Button>,
		);
		await user.tab();
		expect(await screen.findByRole("tooltip")).toHaveTextContent(
			"Save changes first.",
		);
		expect(screen.getByRole("button", { name: "Build" })).toBeDisabled();
		await user.keyboard("{Enter}");
		expect(onClick).not.toHaveBeenCalled();
	});

	it("explains a disabled action on hover", async () => {
		const user = userEvent.setup();
		render(
			<Button disabled disabledReason="Select a revision.">
				Render
			</Button>,
		);
		await user.hover(screen.getByRole("group", { name: "Select a revision." }));
		expect(await screen.findByRole("tooltip")).toHaveTextContent(
			"Select a revision.",
		);
	});

	it("does not wrap an enabled button even when it has a disabled reason", () => {
		render(<Button disabledReason="Select a revision.">Render</Button>);
		expect(screen.queryByRole("group")).not.toBeInTheDocument();
		expect(screen.getByRole("button")).toBeEnabled();
		expect(screen.getByRole("button")).not.toHaveAttribute("disabledReason");
	});

	it("exposes slot / variant / size data attributes", () => {
		render(
			<Button variant="outline" size="sm">
				Save
			</Button>,
		);
		const button = screen.getByRole("button", { name: "Save" });

		expect(button).toHaveAttribute("data-slot", "button");
		expect(button).toHaveAttribute("data-variant", "outline");
		expect(button).toHaveAttribute("data-size", "sm");
	});

	it("composes onto its child via asChild", () => {
		render(
			<Button asChild>
				<a href="/next">Go</a>
			</Button>,
		);
		const link = screen.getByRole("link", { name: "Go" });

		expect(link).toHaveAttribute("data-slot", "button");
		expect(link).toHaveAttribute("href", "/next");
	});

	it("forwards a ref to the underlying button element", () => {
		const ref = vi.fn<(element: HTMLButtonElement | null) => void>();
		render(<Button ref={ref}>Ref</Button>);

		expect(ref).toHaveBeenCalledOnce();
		expect(ref.mock.calls[0]?.[0]).toBeInstanceOf(HTMLButtonElement);
	});

	it("is disabled and non-interactive when disabled", () => {
		render(<Button disabled>Nope</Button>);
		expect(screen.getByRole("button", { name: "Nope" })).toBeDisabled();
	});
});
