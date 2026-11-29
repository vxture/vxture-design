"use client";

/** Common-control acceptance surface: no product CSS or height overrides. */
import { useState } from "react";
import {
  Button,
  Input,
  NativeSelect,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Combobox,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  SegmentedControl,
  Tabs,
  TabsList,
  TabsTrigger,
  Badge,
  StatusBadge,
  Field,
  FieldLabel,
  FieldDescription,
  Textarea,
  Checkbox,
  RadioGroup,
  RadioGroupItem,
  Switch,
  Toggle,
} from "@vxture/design-system";
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
export default function Controls() {
  const [value, setValue] = useState("one");
  return (
    <main className="flex flex-col gap-xl p-lg">
      <h1 className="text-heading-1">Common controls</h1>
      <p className="text-body">
        Stable targets, independent density and text preferences.
      </p>
      {sizes.map((size) => (
        <section
          key={size}
          data-control-row={size}
          className="flex flex-wrap items-center gap-md"
        >
          <span className="text-label">{size}</span>
          <Button size={size}>Submit</Button>
          <Button size={size} variant="outline">
            Cancel
          </Button>
          <Input
            size={size}
            aria-label={`Input ${size}`}
            placeholder="Enter value"
          />
          <NativeSelect size={size} aria-label={`Native ${size}`}>
            <option>One</option>
            <option>Two</option>
          </NativeSelect>
          <Select defaultValue="one">
            <SelectTrigger size={size} aria-label={`Select ${size}`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="one">One</SelectItem>
              <SelectItem value="two">Two</SelectItem>
            </SelectContent>
          </Select>
          <Combobox
            size={size}
            items={[
              { value: "one", label: "One" },
              { value: "two", label: "Two" },
            ]}
            value={value}
            onValueChange={setValue}
          />
          <InputGroup size={size}>
            <InputGroupAddon>$</InputGroupAddon>
            <InputGroupInput
              aria-label={`Grouped ${size}`}
              placeholder="Amount"
            />
          </InputGroup>
          <SegmentedControl
            size={size}
            ariaLabel={`Mode ${size}`}
            value={value}
            onChange={setValue}
            items={[
              { value: "one", label: "One" },
              { value: "two", label: "Two" },
            ]}
          />
          <Tabs defaultValue="one">
            <TabsList size={size}>
              <TabsTrigger value="one">One</TabsTrigger>
              <TabsTrigger value="two">Two</TabsTrigger>
            </TabsList>
          </Tabs>
          <Toggle size={size} aria-label={`Filter ${size}`}>
            Selected tag
          </Toggle>
          <Badge data-acceptance-badge size={size}>
            {size} badge
          </Badge>
          <StatusBadge data-acceptance-badge size={size} tone="success">
            Ready
          </StatusBadge>
        </section>
      ))}
      <section className="grid gap-md">
        <Field>
          <FieldLabel htmlFor="description">Description</FieldLabel>
          <Textarea id="description" rows={3} />
          <FieldDescription>
            Multiline content grows without a fixed single-line height.
          </FieldDescription>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="consent" />
          <FieldLabel htmlFor="consent">Consent</FieldLabel>
        </Field>
        <RadioGroup defaultValue="one" aria-label="Plan">
          <Field orientation="horizontal">
            <RadioGroupItem value="one" id="plan-one" />
            <FieldLabel htmlFor="plan-one">One</FieldLabel>
          </Field>
        </RadioGroup>
        <Field orientation="horizontal">
          <Switch id="notifications" />
          <FieldLabel htmlFor="notifications">Notifications</FieldLabel>
        </Field>
        <Input
          size="lg"
          aria-label="Invalid input"
          aria-invalid
          placeholder="Invalid value"
        />
        <Input
          size="lg"
          aria-label="Readonly input"
          readOnly
          value="Read only"
        />
        <Button size="lg" disabled>
          Disabled action
        </Button>
      </section>
    </main>
  );
}
