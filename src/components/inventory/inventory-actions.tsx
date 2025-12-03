"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Minus, History, ArrowLeftRight } from "lucide-react";
import type { Inventory } from "@/lib/api";

interface InventoryActionsProps {
  item: Inventory;
  trigger: React.ReactNode;
}

export function InventoryActions({ item, trigger }: InventoryActionsProps) {
  const [action, setAction] = useState<
    "adjust" | "purchase" | "history" | "transfer" | null
  >(null);
  const [adjustType, setAdjustType] = useState<"increase" | "decrease">(
    "increase"
  );
  const [quantity, setQuantity] = useState("");
  const [reason, setReason] = useState("");

  const handleClose = () => {
    setAction(null);
    setQuantity("");
    setReason("");
  };

  const handleSubmit = () => {
    console.log("[v0] Action:", action, "Item:", item.productName, "Data:", {
      quantity,
      reason,
      adjustType,
    });
    // TODO: Connect to Laravel API
    handleClose();
  };

  return (
    <>
      <div onClick={(e) => e.stopPropagation()}>{trigger}</div>

      {/* Adjust Stock Dialog */}
      <Dialog
        open={action === "adjust"}
        onOpenChange={(open) => !open && handleClose()}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Adjust Stock - {item.productName}</DialogTitle>
            <DialogDescription>
              Update inventory levels for this product
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Adjustment Type</Label>
              <Select
                value={adjustType}
                onValueChange={(v: any) => setAdjustType(v)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="increase">
                    <div className="flex items-center gap-2">
                      <Plus className="h-4 w-4" />
                      Increase Stock
                    </div>
                  </SelectItem>
                  <SelectItem value="decrease">
                    <div className="flex items-center gap-2">
                      <Minus className="h-4 w-4" />
                      Decrease Stock
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                placeholder="Enter quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="reason">Reason</Label>
              <Textarea
                id="reason"
                placeholder="e.g., Damaged goods, Stock count correction"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </div>
            <div className="p-3 bg-muted rounded-lg text-sm">
              <p className="font-medium">Current Stock: {item.currentStock}</p>
              <p className="text-muted-foreground">
                New Stock:{" "}
                {adjustType === "increase"
                  ? item.currentStock + (Number.parseInt(quantity) || 0)
                  : item.currentStock - (Number.parseInt(quantity) || 0)}
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button onClick={handleSubmit}>Confirm Adjustment</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Purchase Order Sheet */}
      <Sheet
        open={action === "purchase"}
        onOpenChange={(open) => !open && handleClose()}
      >
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Create Purchase Order</SheetTitle>
            <SheetDescription>Order new stock from supplier</SheetDescription>
          </SheetHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Product</Label>
              <Input value={item.productName} disabled />
            </div>
            <div className="grid gap-2">
              <Label>Supplier</Label>
              <Input value={item.supplier} disabled />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="po-quantity">Order Quantity</Label>
              <Input
                id="po-quantity"
                type="number"
                placeholder="Enter quantity to order"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="po-notes">Notes</Label>
              <Textarea
                id="po-notes"
                placeholder="Additional notes for supplier"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </div>
            <div className="p-3 bg-muted rounded-lg text-sm space-y-1">
              <p className="flex justify-between">
                <span>Unit Cost:</span>
                <span className="font-medium">${item.costPrice}</span>
              </p>
              <p className="flex justify-between">
                <span>Total Cost:</span>
                <span className="font-bold">
                  ${item.costPrice * (Number.parseInt(quantity) || 0)}
                </span>
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={handleClose}
              className="flex-1 bg-transparent"
            >
              Cancel
            </Button>
            <Button onClick={handleSubmit} className="flex-1">
              Create PO
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      {/* Stock History Sheet */}
      <Sheet
        open={action === "history"}
        onOpenChange={(open) => !open && handleClose()}
      >
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Stock History - {item.productName}</SheetTitle>
            <SheetDescription>Recent inventory movements</SheetDescription>
          </SheetHeader>
          <div className="space-y-4 py-4">
            {[
              {
                date: "2024-01-20",
                type: "Adjustment",
                qty: "+50",
                reason: "New stock received",
                user: "Admin",
              },
              {
                date: "2024-01-18",
                type: "Sale",
                qty: "-15",
                reason: "Order #1234",
                user: "System",
              },
              {
                date: "2024-01-15",
                type: "Transfer",
                qty: "-20",
                reason: "To Warehouse B",
                user: "Admin",
              },
              {
                date: "2024-01-10",
                type: "Adjustment",
                qty: "-5",
                reason: "Damaged goods",
                user: "Manager",
              },
            ].map((entry, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3 border rounded-lg"
              >
                <History className="h-4 w-4 mt-0.5 text-muted-foreground" />
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between items-start">
                    <p className="font-medium text-sm">{entry.type}</p>
                    <span
                      className={`font-mono text-sm font-bold ${
                        entry.qty.startsWith("+")
                          ? "text-emerald-600"
                          : "text-red-600"
                      }`}
                    >
                      {entry.qty}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {entry.reason}
                  </p>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{entry.user}</span>
                    <span>{entry.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SheetContent>
      </Sheet>

      {/* Transfer Stock Dialog */}
      <Dialog
        open={action === "transfer"}
        onOpenChange={(open) => !open && handleClose()}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Transfer Stock - {item.productName}</DialogTitle>
            <DialogDescription>
              Move inventory between warehouses
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>From Warehouse</Label>
              <Input value={item.warehouse} disabled />
            </div>
            <div className="grid gap-2">
              <Label>To Warehouse</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select destination" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="warehouse-a">Main Warehouse</SelectItem>
                  <SelectItem value="warehouse-b">
                    Distribution Center
                  </SelectItem>
                  <SelectItem value="warehouse-c">Regional Hub</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="transfer-qty">Quantity to Transfer</Label>
              <Input
                id="transfer-qty"
                type="number"
                max={item.availableStock}
                placeholder="Enter quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Available: {item.availableStock} units
              </p>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="transfer-notes">Transfer Notes</Label>
              <Textarea
                id="transfer-notes"
                placeholder="Reason for transfer"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button onClick={handleSubmit}>
              <ArrowLeftRight className="h-4 w-4 mr-2" />
              Transfer Stock
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Hidden buttons to trigger dialogs */}
      <div className="hidden">
        <Button onClick={() => setAction("adjust")}>Adjust</Button>
        <Button onClick={() => setAction("purchase")}>Purchase</Button>
        <Button onClick={() => setAction("history")}>History</Button>
        <Button onClick={() => setAction("transfer")}>Transfer</Button>
      </div>
    </>
  );
}

// Export individual action triggers
export function AdjustStockButton({ item }: { item: Inventory }) {
  const [open, setOpen] = useState(false);
  return (
    <InventoryActions
      item={item}
      trigger={
        <button
          onClick={() => setOpen(true)}
          className="w-full text-left px-2 py-1.5 text-sm hover:bg-accent rounded"
        >
          Adjust Stock
        </button>
      }
    />
  );
}
