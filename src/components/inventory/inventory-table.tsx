"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  MoreHorizontal,
  Plus,
  Minus,
  History,
  ArrowLeftRight,
} from "lucide-react";
import type { Inventory } from "@/lib/api";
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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface InventoryTableProps {
  inventory: Inventory[];
}

export function InventoryTable({ inventory }: InventoryTableProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<Inventory | null>(null);
  const [action, setAction] = useState<
    "adjust" | "purchase" | "history" | "transfer" | null
  >(null);
  const [adjustType, setAdjustType] = useState<"increase" | "decrease">(
    "increase"
  );
  const [quantity, setQuantity] = useState("");
  const [reason, setReason] = useState("");

  const filteredInventory = inventory.filter(
    (item) =>
      item.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAction = (item: Inventory, actionType: typeof action) => {
    setSelectedItem(item);
    setAction(actionType);
  };

  const handleClose = () => {
    setAction(null);
    setSelectedItem(null);
    setQuantity("");
    setReason("");
  };

  const handleSubmit = () => {
    console.log(
      "[v0] Action:",
      action,
      "Item:",
      selectedItem?.productName,
      "Data:",
      { quantity, reason, adjustType }
    );
    // TODO: Connect to Laravel API
    handleClose();
  };

  return (
    <>
      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by product name or SKU..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Product</TableHead>
            <TableHead className="hidden md:table-cell">SKU</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="hidden lg:table-cell">Warehouse</TableHead>
            <TableHead className="">Current</TableHead>
            <TableHead className="hidden md:table-cell">Reserved</TableHead>
            <TableHead className="">Available</TableHead>
            <TableHead className="hidden lg:table-cell">Supplier</TableHead>
            <TableHead className="w-[50px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredInventory.map((item) => (
            <TableRow key={item.id}>
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-medium">{item.productName}</span>
                  <span className="text-xs text-muted-foreground">
                    {item.category}
                  </span>
                </div>
              </TableCell>
              <TableCell className="hidden md:table-cell font-mono text-sm">
                {item.sku}
              </TableCell>
              <TableCell>
                <StatusBadge status={item.status as any} />
              </TableCell>
              <TableCell className="hidden lg:table-cell text-sm">
                {item.warehouse}
              </TableCell>
              <TableCell className="">
                <Badge variant="outline" className="font-mono">
                  {item.currentStock}
                </Badge>
              </TableCell>
              <TableCell className="hidden md:table-cell">
                <Badge variant="secondary" className="font-mono">
                  {item.reservedStock}
                </Badge>
              </TableCell>
              <TableCell className="">
                <Badge
                  variant="outline"
                  className={`font-mono ${
                    item.availableStock === 0
                      ? "border-red-500 text-red-700"
                      : item.availableStock <= item.lowStockThreshold
                      ? "border-amber-500 text-amber-700"
                      : "border-emerald-500 text-emerald-700"
                  }`}
                >
                  {item.availableStock}
                </Badge>
              </TableCell>
              <TableCell className="hidden lg:table-cell text-sm">
                {item.supplier}
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button size="icon" variant="ghost">
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Actions</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={() => handleAction(item, "adjust")}
                    >
                      Adjust Stock
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleAction(item, "purchase")}
                    >
                      Create Purchase Order
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleAction(item, "history")}
                    >
                      View History
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleAction(item, "transfer")}
                    >
                      Transfer Stock
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {selectedItem && (
        <>
          {/* Adjust Stock Dialog */}
          <Dialog
            open={action === "adjust"}
            onOpenChange={(open) => !open && handleClose()}
          >
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  Adjust Stock - {selectedItem.productName}
                </DialogTitle>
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
                  <p className="font-medium">
                    Current Stock: {selectedItem.currentStock}
                  </p>
                  <p className="text-muted-foreground">
                    New Stock:{" "}
                    {adjustType === "increase"
                      ? selectedItem.currentStock +
                        (Number.parseInt(quantity) || 0)
                      : selectedItem.currentStock -
                        (Number.parseInt(quantity) || 0)}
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
                <SheetDescription>
                  Order new stock from supplier
                </SheetDescription>
              </SheetHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label>Product</Label>
                  <Input value={selectedItem.productName} disabled />
                </div>
                <div className="grid gap-2">
                  <Label>Supplier</Label>
                  <Input value={selectedItem.supplier} disabled />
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
                    <span className="font-medium">
                      ${selectedItem.costPrice}
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span>Total Cost:</span>
                    <span className="font-bold">
                      $
                      {selectedItem.costPrice *
                        (Number.parseInt(quantity) || 0)}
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
                <SheetTitle>
                  Stock History - {selectedItem.productName}
                </SheetTitle>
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
                <DialogTitle>
                  Transfer Stock - {selectedItem.productName}
                </DialogTitle>
                <DialogDescription>
                  Move inventory between warehouses
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label>From Warehouse</Label>
                  <Input value={selectedItem.warehouse} disabled />
                </div>
                <div className="grid gap-2">
                  <Label>To Warehouse</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select destination" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="warehouse-a">
                        Main Warehouse
                      </SelectItem>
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
                    max={selectedItem.availableStock}
                    placeholder="Enter quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    Available: {selectedItem.availableStock} units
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
        </>
      )}
    </>
  );
}
