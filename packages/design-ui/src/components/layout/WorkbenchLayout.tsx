"use client";
import * as React from "react";
import { createPortal } from "react-dom";
import { ScrollArea } from "../base/display/ScrollArea";
import { cn } from "../../utils/cn";
/** Persistent inspector with a fixed header; the shell owns its page-level dock. */
export function WorkbenchLayout({main,inspector,mainLabel,inspectorLabel,inspectorTarget,className}:Readonly<{
 main:React.ReactNode;inspector:React.ReactNode;mainLabel:string;inspectorLabel:string;className?:string;
 /** Undefined: standalone layout. Null: wait for the shell dock to mount. */
 inspectorTarget?:HTMLElement|null|undefined;
}>){
 const panel=<aside aria-label={inspectorLabel} className="flex h-full min-h-0 min-w-0 flex-col">
  <header className="flex h-header-lg shrink-0 items-center border-b border-border px-xl"><h2 className="text-title-sm">{inspectorLabel}</h2></header>
  <ScrollArea scrollbarAppearance="hint" className="min-h-0 flex-1" tabIndex={0} aria-label={inspectorLabel}><div className="p-xl">{inspector}</div></ScrollArea>
 </aside>;
 if(inspectorTarget!==undefined)return <><section aria-label={mainLabel} className={cn("min-w-0",className)}>{main}</section>{inspectorTarget&&createPortal(panel,inspectorTarget)}</>;
 return <div className={cn("grid min-h-0 grid-cols-1 gap-lg lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]",className)}>
 <ScrollArea role="region" aria-label={mainLabel} tabIndex={0} className="h-[68dvh] min-w-0 rounded-md border border-border bg-card"><div className="p-xl">{main}</div></ScrollArea>
 <div className="h-[68dvh] min-w-0 rounded-md border border-border bg-card">{panel}</div>
 </div>;}
