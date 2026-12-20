import { fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import "@shiron/ui/styles/globals.css";
import * as Context from "./context-menu";
import * as Dropdown from "./dropdown-menu";
import * as Menubar from "./menubar";

const menus = [
	{
		name: "context",
		render: () => (
			<Context.ContextMenu>
				<Context.ContextMenuTrigger>Open menu</Context.ContextMenuTrigger>
				<Context.ContextMenuContent>
					<Context.ContextMenuItem variant="destructive">
						<span>Delete item</span>
					</Context.ContextMenuItem>
					<Context.ContextMenuSub open>
						<Context.ContextMenuSubTrigger>More</Context.ContextMenuSubTrigger>
						<Context.ContextMenuSubContent>
							<Context.ContextMenuItem variant="destructive">
								<span>Delete nested item</span>
							</Context.ContextMenuItem>
						</Context.ContextMenuSubContent>
					</Context.ContextMenuSub>
				</Context.ContextMenuContent>
			</Context.ContextMenu>
		),
	},
	{
		name: "dropdown",
		render: () => (
			<Dropdown.DropdownMenu defaultOpen>
				<Dropdown.DropdownMenuTrigger>Open menu</Dropdown.DropdownMenuTrigger>
				<Dropdown.DropdownMenuContent>
					<Dropdown.DropdownMenuItem variant="destructive">
						<span>Delete item</span>
					</Dropdown.DropdownMenuItem>
					<Dropdown.DropdownMenuSub open>
						<Dropdown.DropdownMenuSubTrigger>
							More
						</Dropdown.DropdownMenuSubTrigger>
						<Dropdown.DropdownMenuSubContent>
							<Dropdown.DropdownMenuItem variant="destructive">
								<span>Delete nested item</span>
							</Dropdown.DropdownMenuItem>
						</Dropdown.DropdownMenuSubContent>
					</Dropdown.DropdownMenuSub>
				</Dropdown.DropdownMenuContent>
			</Dropdown.DropdownMenu>
		),
	},
	{
		name: "menubar",
		render: () => (
			<Menubar.Menubar defaultValue="actions">
				<Menubar.MenubarMenu value="actions">
					<Menubar.MenubarTrigger>Open menu</Menubar.MenubarTrigger>
					<Menubar.MenubarContent>
						<Menubar.MenubarItem variant="destructive">
							<span>Delete item</span>
						</Menubar.MenubarItem>
						<Menubar.MenubarSub open>
							<Menubar.MenubarSubTrigger>More</Menubar.MenubarSubTrigger>
							<Menubar.MenubarSubContent>
								<Menubar.MenubarItem variant="destructive">
									<span>Delete nested item</span>
								</Menubar.MenubarItem>
							</Menubar.MenubarSubContent>
						</Menubar.MenubarSub>
					</Menubar.MenubarContent>
				</Menubar.MenubarMenu>
			</Menubar.Menubar>
		),
	},
] as const;

afterEach(() => {
	document.documentElement.removeAttribute("data-theme");
});

describe.each(["jasper", "amethyst"])("destructive menus in %s", (theme) => {
	it.each(menus)(
		"preserves the error color in $name items and submenus, including focus",
		(menu) => {
			document.documentElement.dataset.theme = theme;
			const view = render(menu.render());
			if (menu.name === "context")
				fireEvent.contextMenu(view.getByText("Open menu"));

			const probe = document.createElement("span");
			probe.style.color = "var(--destructive)";
			probe.style.backgroundColor = `color-mix(in oklab, var(--destructive) ${theme === "amethyst" ? 20 : 10}%, transparent)`;
			document.body.append(probe);
			const expected = getComputedStyle(probe).color;
			const expectedBackground = getComputedStyle(probe).backgroundColor;
			probe.remove();

			const items = view.baseElement.querySelectorAll<HTMLElement>(
				'[role="menuitem"][data-variant="destructive"]',
			);
			expect(items).toHaveLength(2);
			for (const item of items) {
				expect(getComputedStyle(item).color).toBe(expected);
				expect(getComputedStyle(item.querySelector("span")!).color).toBe(
					expected,
				);
				item.focus();
				expect(getComputedStyle(item).color).toBe(expected);
				expect(getComputedStyle(item).backgroundColor).toBe(expectedBackground);
				expect(getComputedStyle(item.querySelector("span")!).color).toBe(
					expected,
				);
			}
		},
	);
});
