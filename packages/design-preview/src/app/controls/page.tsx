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
  SearchSelect,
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
  FieldError,
  Icon,
  Textarea,
  Checkbox,
  RadioGroup,
  RadioGroupItem,
  Switch,
  Toggle,
  TabsContent,
} from "@vxture/design-system";
const sizes = ["xs", "sm", "default", "lg", "xl"] as const;
export default function Controls() {
  const [value, setValue] = useState("one");
  return (
    <main
      data-preview-purpose="specification"
      className="flex flex-col gap-xl p-lg"
    >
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
          <span className="text-label-lg">{size}</span>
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
          <SearchSelect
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
      <section data-compound-extras className="grid min-w-0 grid-cols-1 gap-md">
        <InputGroup>
          <InputGroupAddon>@</InputGroupAddon>
          <InputGroupInput aria-label="Default group" />
        </InputGroup>
        <InputGroup>
          <InputGroupInput aria-label="Invalid group" aria-invalid />
        </InputGroup>
        <InputGroup>
          <InputGroupInput aria-label="Disabled group" disabled />
        </InputGroup>
        <SearchSelect
          value={value}
          onValueChange={setValue}
          searchPlaceholder="Find compound choice"
          items={[
            { value: "one", label: "One" },
            { value: "blocked", label: "Blocked", disabled: true },
            { value: "two", label: "Two" },
          ]}
        />
        <SegmentedControl
          value={value}
          onChange={setValue}
          ariaLabel="Default compound mode"
          items={[
            { value: "one", label: "One" },
            { value: "blocked", label: "Blocked", disabled: true },
            { value: "two", label: "Two" },
          ]}
        />
        <SegmentedControl
          variant="preference"
          value={value}
          onChange={setValue}
          ariaLabel="Preference mode"
          items={[
            { value: "one", label: "One" },
            { value: "two", label: "Two" },
          ]}
        />
        <Tabs defaultValue="one">
          <TabsList aria-label="Compound pages">
            <TabsTrigger value="one">One</TabsTrigger>
            <TabsTrigger value="blocked" disabled>
              Blocked
            </TabsTrigger>
            <TabsTrigger value="two">Two</TabsTrigger>
          </TabsList>
          <TabsContent value="one">First panel</TabsContent>
          <TabsContent value="two">Second panel</TabsContent>
        </Tabs>
        <Toggle aria-label="Default filter">Filter</Toggle>
        <Toggle size="icon-default" aria-label="Icon filter">
          <Icon name="filter" />
        </Toggle>
      </section>
      <section
        data-foundation-extras
        className="grid min-w-0 grid-cols-1 gap-md"
      >
        <div data-annotation-row className="flex flex-wrap items-center gap-md">
          <Badge size="sm">Small</Badge>
          <Badge>Default</Badge>
          <Badge size="lg">Large</Badge>
          <StatusBadge tone="success">Ready</StatusBadge>
          <Icon name="check" />
          <Icon name="check" size="md" />
        </div>
        {(["sm", "default", "lg"] as const).map((size) => (
          <Field key={size}>
            <FieldLabel htmlFor={`multiline-${size}`}>
              {size} multiline
            </FieldLabel>
            <Textarea id={`multiline-${size}`} size={size} rows={1} />
          </Field>
        ))}
        <Field data-invalid="true">
          <FieldLabel htmlFor="invalid-name" required>
            Name
          </FieldLabel>
          <Input
            id="invalid-name"
            aria-invalid
            aria-describedby="name-description name-error"
          />
          <FieldDescription id="name-description">
            Use a readable display name.
          </FieldDescription>
          <FieldError id="name-error">A name is required.</FieldError>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="disabled-consent" disabled />
          <FieldLabel htmlFor="disabled-consent">
            Unavailable consent
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="partial-consent" indeterminate />
          <FieldLabel htmlFor="partial-consent">Partial consent</FieldLabel>
        </Field>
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
          <Field orientation="horizontal">
            <RadioGroupItem value="two" id="plan-two" />
            <FieldLabel htmlFor="plan-two">Two</FieldLabel>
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
