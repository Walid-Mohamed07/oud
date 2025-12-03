"use client";

import { Button } from "@/components/ui/button";
import { Download, Package } from "lucide-react";

export function InventoryPageActions() {
  return (
    <div className="flex gap-2">
      <Button
        variant="outline"
        size="sm"
        className="h-8 gap-1 bg-transparent"
        onClick={() => {
          //   toast({
          //     title: "Export Started",
          //     description: "Inventory report is downloading.",
          //   });
        }}
      >
        <Download className="h-3.5 w-3.5" />
        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
          Export
        </span>
      </Button>
      <Button
        size="sm"
        className="h-8 gap-1"
        onClick={() => {
          //   toast({
          //     title: "Restock Request",
          //     description: "Restock order initiated.",
          //   });
        }}
      >
        <Package className="h-3.5 w-3.5" />
        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
          Restock
        </span>
      </Button>
    </div>
  );
}
