import { act, render, renderHook } from "@testing-library/react";
import { ThemeProvider } from "next-themes";
import { toast } from "sonner";
import { afterEach, describe, expect, it } from "vitest";
import { Toaster } from "@shiron/ui/components/ui/sonner";
import { useTheme } from "@shiron/ui/hooks/use-theme";

function setStandaloneTheme(name: "amethyst" | "jasper") {
	const { result } = renderHook(() => useTheme());
	act(() => result.current.setTheme(name));
}

async function toasterTheme(): Promise<string | null> {
	act(() => {
		toast("Saved");
	});
	const list = await findToaster();
	return list.getAttribute("data-sonner-theme");
}

async function findToaster(): Promise<Element> {
	for (let attempt = 0; attempt < 50; attempt++) {
		const list = document.querySelector("[data-sonner-toaster]");
		if (list) return list;
		await act(() => new Promise((resolve) => setTimeout(resolve, 10)));
	}
	throw new Error("The toaster did not render a toast list.");
}

afterEach(() => {
	act(() => {
		toast.dismiss();
	});
});

describe("Toaster", () => {
	it("follows the standalone theme store when no ThemeProvider is mounted", async () => {
		setStandaloneTheme("jasper");
		render(<Toaster />);
		expect(await toasterTheme()).toBe("light");
	});

	it("follows a dark standalone theme", async () => {
		setStandaloneTheme("amethyst");
		render(<Toaster />);
		expect(await toasterTheme()).toBe("dark");
	});

	it("prefers next-themes when a ThemeProvider is mounted", async () => {
		setStandaloneTheme("amethyst");
		render(
			<ThemeProvider
				attribute="data-theme"
				themes={["amethyst", "jasper"]}
				defaultTheme="jasper"
				enableSystem={false}
				storageKey="sonner-test-theme"
			>
				<Toaster />
			</ThemeProvider>,
		);
		expect(await toasterTheme()).toBe("light");
	});

	it("lets an explicit theme prop win", async () => {
		setStandaloneTheme("amethyst");
		render(<Toaster theme="light" />);
		expect(await toasterTheme()).toBe("light");
	});
});
