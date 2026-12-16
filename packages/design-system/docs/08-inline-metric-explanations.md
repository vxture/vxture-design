# Inline metric explanations

适用版本：**DS 18.0.0-rc.0**（manifest基线；本工作树增补尚未发布）。

`MetricSummaryItem.hint` adds a concise explanation to an inline metric without changing its navigation or filter action. The shared Tooltip opens on hover and keyboard focus; the original anchor/button remains the trigger and keeps its accessible name, URL, pressed/current state and focus recipe. Read only metrics with hints become keyboard-focusable so their explanation is reachable.

Pass a localized string from the product. Do not put business rules, permission decisions or aggregate queries in the DS item. Use the hint to explain the source or meaning of a reading, not to repeat the label or number.

Example:

```tsx
<MetricSummary
  aria-label="Plan totals"
  items={[
    {
      id: "active",
      label: "In progress",
      value: 6,
      unit: "items",
      hint: "Published plans currently in execution.",
      onActivate: () => setFilter("active"),
      active: filter === "active",
    },
  ]}
/>
```
