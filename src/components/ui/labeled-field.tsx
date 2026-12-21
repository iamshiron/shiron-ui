"use client";

import { useId } from "react";

import { cn } from "@shiron/ui/lib/utils";
import {
	Field,
	FieldDescription,
	FieldLabel,
} from "@shiron/ui/components/ui/field";
import { Input } from "@shiron/ui/components/ui/input";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
	InputGroupText,
} from "@shiron/ui/components/ui/input-group";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@shiron/ui/components/ui/tooltip";

type LabeledFieldProps = {
	label: React.ReactNode;
	/** Keeps the label for assistive technology where the layout already names the control. */
	labelHidden?: boolean | undefined;
	description?: React.ReactNode;
	/** Applies to the field, not the control. */
	className?: string | undefined;
	/** Renders the control with the label's target `id` and, while a description is shown, its `aria-describedby` target. */
	children: (id: string, descriptionId: string | undefined) => React.ReactNode;
};

/** Labels any control and associates its description. */
function LabeledField({
	label,
	labelHidden = false,
	description,
	className,
	children,
}: LabeledFieldProps) {
	const id = useId();
	const descriptionId = description ? `${id}-description` : undefined;
	return (
		<Field data-slot="labeled-field" className={cn("min-w-0", className)}>
			<FieldLabel htmlFor={id} className={cn(labelHidden && "sr-only")}>
				{label}
			</FieldLabel>
			{children(id, descriptionId)}
			{description && (
				<FieldDescription id={descriptionId}>{description}</FieldDescription>
			)}
		</Field>
	);
}

type TextFieldProps = Omit<
	React.ComponentProps<"input">,
	"id" | "value" | "onChange"
> &
	Omit<LabeledFieldProps, "children"> & {
		value: string;
		onChange: (value: string) => void;
		/** A short explanation shown on hover or keyboard focus while the field is disabled. */
		disabledReason?: string | null | undefined;
	};

// Disabled inputs receive no focus or pointer events, so a wrapper carries the explanation.
function DisabledReason({
	reason,
	children,
}: {
	reason: string | null | undefined;
	children: React.ReactElement;
}) {
	if (!reason) return children;
	return (
		<TooltipProvider delayDuration={250}>
			<Tooltip>
				<TooltipTrigger asChild>
					<span
						className="flex min-w-0 cursor-not-allowed rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring/30 *:grow"
						// oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keeps the explanation reachable by keyboard.
						tabIndex={0}
						// oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- A fieldset would add form semantics around one control.
						role="group"
						aria-label={reason}
					>
						{children}
					</span>
				</TooltipTrigger>
				<TooltipContent>{reason}</TooltipContent>
			</Tooltip>
		</TooltipProvider>
	);
}

/** A labeled text input reporting its raw content. */
function TextField({
	label,
	labelHidden,
	description,
	className,
	value,
	onChange,
	disabledReason,
	...input
}: TextFieldProps) {
	return (
		<LabeledField
			label={label}
			labelHidden={labelHidden}
			description={description}
			className={className}
		>
			{(id, descriptionId) => (
				<DisabledReason reason={input.disabled ? disabledReason : null}>
					<Input
						id={id}
						aria-describedby={descriptionId}
						value={value}
						onChange={(event) => onChange(event.target.value)}
						{...input}
					/>
				</DisabledReason>
			)}
		</LabeledField>
	);
}

/**
 * A labeled non-negative number with its unit. The value stays raw text so
 * partial entries survive; parse it on submit. Input props override the defaults.
 */
function QuantityField({
	label,
	labelHidden,
	description,
	className,
	value,
	onChange,
	disabledReason,
	unit,
	...input
}: TextFieldProps & { unit: React.ReactNode }) {
	return (
		<LabeledField
			label={label}
			labelHidden={labelHidden}
			description={description}
			className={className}
		>
			{(id, descriptionId) => (
				<DisabledReason reason={input.disabled ? disabledReason : null}>
					<InputGroup>
						<InputGroupInput
							id={id}
							aria-describedby={descriptionId}
							type="number"
							step="any"
							min={0}
							className="tabular-nums"
							value={value}
							onChange={(event) => onChange(event.target.value)}
							{...input}
						/>
						<InputGroupAddon align="inline-end">
							<InputGroupText>{unit}</InputGroupText>
						</InputGroupAddon>
					</InputGroup>
				</DisabledReason>
			)}
		</LabeledField>
	);
}

export { LabeledField, QuantityField, TextField };
