"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";

import { cn } from "@/app/lib/utils";
import { IoClose } from "react-icons/io5";

function Sheet(props: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="sheet" {...props} />;
}

function SheetTrigger(
  props: React.ComponentProps<typeof DialogPrimitive.Trigger>,
) {
  return <DialogPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

function SheetClose(props: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="sheet-close" {...props} />;
}

function SheetContent({
  side = "right",
  className,
  children,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  side?: "top" | "right" | "bottom" | "left";
}) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/40" />

      <DialogPrimitive.Content
        data-slot="sheet-content"
        className={cn(
          "fixed z-50 flex h-full w-[80%] flex-col bg-background p-5 shadow-xl outline-none",
          side === "right" && "inset-y-0 right-0",
          side === "left" && "inset-y-0 left-0",
          side === "top" && "inset-x-0 top-0 h-auto",
          side === "bottom" && "inset-x-0 bottom-0 h-auto",
          className,
        )}
        {...props}
      >
        {children}

        <DialogPrimitive.Close
          className="absolute left-4 top-4 rounded-sm p-1 opacity-70 transition-opacity hover:opacity-100"
          aria-label="بستن منو"
        >
          <IoClose className="size-5 cursor-pointer" />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

function SheetTitle(props: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return <DialogPrimitive.Title data-slot="sheet-title" {...props} />;
}

function SheetDescription(
  props: React.ComponentProps<typeof DialogPrimitive.Description>,
) {
  return (
    <DialogPrimitive.Description data-slot="sheet-description" {...props} />
  );
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetDescription,
};
