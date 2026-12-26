import * as React from "react";
import {
  Card,
  CardContent,
  Icon,
  InputGroup,
  InputGroupAddon,
  ScrollArea,
  cn,
} from "@vxture/design-ui";

/** The conversation owns the vertical scroll; controls can stay outside it. */
export const ConversationTranscript = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function ConversationTranscript({ className, children, ...props }, ref) {
  const viewportProps = {
    role: "log",
    tabIndex: 0,
    "data-slot": "conversation-transcript",
    className: cn("overscroll-contain", className),
    ...props,
  };
  return (
    <ScrollArea
      className="min-h-0 min-w-0 flex-1"
      scrollbarAppearance="hint"
      viewportRef={ref}
      viewportProps={viewportProps}
    >
      <div className="flex min-w-0 flex-col gap-md p-md">{children}</div>
    </ScrollArea>
  );
});

export function ConversationMessage({
  role,
  author,
  children,
  attachments,
  footer,
}: Readonly<{
  role: "user" | "assistant" | "tool" | "system";
  author: string;
  children: React.ReactNode;
  attachments?: React.ReactNode;
  footer?: React.ReactNode;
}>) {
  return (
    <article
      aria-label={author}
      data-slot="conversation-message"
      data-ai-role={role}
      className={cn(
        "flex min-w-0 flex-col gap-xs",
        role === "user" &&
          "w-fit max-w-[85%] self-end rounded-lg bg-primary-muted px-sm py-xs text-foreground",
        role !== "user" && "self-start",
      )}
    >
      {role !== "user" && role !== "assistant" && (
        <span
          aria-hidden="true"
          className="text-body-small text-muted-foreground"
        >
          {author}
        </span>
      )}
      <div className="min-w-0 whitespace-pre-wrap wrap-anywhere text-body">
        {children}
      </div>
      {attachments}
      {footer}
    </article>
  );
}

/** Compact status line for the current turn, with motion only while active. */
export function ConversationProgress({
  children,
  state = "running",
}: Readonly<{
  children: React.ReactNode;
  state?: "running" | "waiting" | "attention";
}>) {
  return (
    <div
      role="status"
      data-slot="conversation-progress"
      data-state={state}
      className={cn(
        "flex min-w-0 items-center gap-2xs text-label-small text-muted-foreground",
        state === "attention" && "text-warning-text",
      )}
    >
      <Icon
        name={
          state === "running"
            ? "spinner"
            : state === "attention"
              ? "warning"
              : "clock"
        }
        size="xs"
        className={state === "running" ? "motion-safe:animate-spin" : undefined}
      />
      <span className="min-w-0 wrap-anywhere">{children}</span>
    </div>
  );
}

export function ConversationOperation({
  title,
  summary,
  children,
  status,
  notice,
  actions,
  tone = "warning",
}: Readonly<{
  title: string;
  summary: React.ReactNode;
  children?: React.ReactNode;
  status?: string;
  notice?: string;
  actions?: React.ReactNode;
  tone?: "warning" | "neutral";
}>) {
  const id = React.useId();
  return (
    <section aria-labelledby={id} data-slot="conversation-operation">
      <Card className="gap-0 py-sm">
        <CardContent className="flex min-w-0 flex-col gap-sm px-md">
          <div className="flex items-center justify-between gap-xs">
            <h3
              id={id}
              className="flex min-w-0 items-center gap-xs text-title-default"
            >
              <Icon name="clipboard" className="shrink-0 text-primary-text" />
              <span className="wrap-anywhere">{title}</span>
            </h3>
            {status && (
              <span
                role="status"
                className={cn(
                  "shrink-0 text-body-small",
                  tone === "warning"
                    ? "text-warning-text"
                    : "text-muted-foreground",
                )}
              >
                {status}
              </span>
            )}
          </div>
          <div className="wrap-anywhere text-body">{summary}</div>
          {children}
          {notice && (
            <p
              role="status"
              className={cn(
                "wrap-anywhere text-body-small",
                tone === "warning"
                  ? "text-warning-text"
                  : "text-muted-foreground",
              )}
            >
              {notice}
            </p>
          )}
          {actions && (
            <div className="flex flex-wrap items-center gap-xs">{actions}</div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}

export function ConversationComposerActions({
  leading,
  trailing,
}: Readonly<{ leading?: React.ReactNode; trailing: React.ReactNode }>) {
  return (
    <InputGroupAddon align="block-end" className="flex-wrap gap-xs">
      <div className="flex min-w-0 flex-wrap items-center gap-2xs">
        {leading}
      </div>
      <div className="ms-auto flex items-center gap-2xs">{trailing}</div>
    </InputGroupAddon>
  );
}

export function ConversationComposer({
  className,
  ...props
}: React.ComponentProps<typeof InputGroup>) {
  return (
    <InputGroup
      {...props}
      appearance="composer"
      data-conversation-composer=""
      className={cn("rounded-lg border-border bg-card dark:bg-card", className)}
    />
  );
}
