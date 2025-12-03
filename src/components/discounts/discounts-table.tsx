"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { StatusBadge } from "@/components/ui/status-badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Search, Filter, MoreHorizontal } from "lucide-react"
import type { Discount } from "@/lib/api"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface DiscountsTableProps {
  discounts: Discount[]
}

export function DiscountsTable({ discounts }: DiscountsTableProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [showFilters, setShowFilters] = useState(false)
  const [selectedDiscount, setSelectedDiscount] = useState<Discount | null>(null)
  const [action, setAction] = useState<"edit" | "usage" | "deactivate" | null>(null)

  const filteredDiscounts = discounts.filter((discount) => {
    const matchesSearch =
      discount.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      discount.type.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === "all" || discount.status === statusFilter
    const matchesType = typeFilter === "all" || discount.type === typeFilter

    return matchesSearch && matchesStatus && matchesType
  })

  const handleAction = (discount: Discount, actionType: typeof action) => {
    setSelectedDiscount(discount)
    setAction(actionType)
  }

  const handleClose = () => {
    setAction(null)
    setSelectedDiscount(null)
  }

  const handleDeactivate = () => {
    console.log("[v0] Deactivating discount:", selectedDiscount?.code)
    // TODO: Connect to Laravel API
    handleClose()
  }

  return (
    <>
      <div className="flex items-center gap-2 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground rtl:left-auto rtl:right-2.5" />
          <Input
            type="search"
            placeholder="Search discount codes..."
            className="pl-8 rtl:pl-4 rtl:pr-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button
          variant="outline"
          size="icon"
          onClick={() => setShowFilters(!showFilters)}
          className={showFilters ? "bg-muted" : ""}
        >
          <Filter className="h-4 w-4" />
        </Button>
      </div>

      {showFilters && (
        <div className="flex gap-2 mb-4 p-4 border rounded-lg bg-muted/50">
          <div className="flex-1">
            <label className="text-xs font-medium mb-1.5 block">Status</label>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Scheduled">Scheduled</SelectItem>
                <SelectItem value="Expired">Expired</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1">
            <label className="text-xs font-medium mb-1.5 block">Type</label>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Percentage">Percentage</SelectItem>
                <SelectItem value="Fixed Amount">Fixed Amount</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-end">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setStatusFilter("all")
                setTypeFilter("all")
              }}
            >
              Reset
            </Button>
          </div>
        </div>
      )}

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Code</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Value</TableHead>
            <TableHead>Usage</TableHead>
            <TableHead>Date Range</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredDiscounts.map((discount) => (
            <TableRow key={discount.id}>
              <TableCell className="font-medium font-mono">{discount.code}</TableCell>
              <TableCell>{discount.type}</TableCell>
              <TableCell>{discount.type === "Percentage" ? `${discount.value}%` : `$${discount.value}`}</TableCell>
              <TableCell>
                {discount.usage_count}
                {discount.usage_limit ? ` / ${discount.usage_limit}` : ""}
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {discount.start_date}
                {discount.end_date ? ` to ${discount.end_date}` : " (Ongoing)"}
              </TableCell>
              <TableCell>
                <StatusBadge status={discount.status} />
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Actions</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => handleAction(discount, "edit")}>Edit Discount</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleAction(discount, "usage")}>View Usage</DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600" onClick={() => handleAction(discount, "deactivate")}>
                      Deactivate
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {selectedDiscount && (
        <>
          {/* Edit Discount Sheet */}
          <Sheet open={action === "edit"} onOpenChange={(open) => !open && handleClose()}>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Edit Discount</SheetTitle>
                <SheetDescription>Update discount code settings</SheetDescription>
              </SheetHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <label className="text-sm font-medium">Code</label>
                  <Input value={selectedDiscount.code} disabled />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium">Type</label>
                  <Select defaultValue={selectedDiscount.type}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Percentage">Percentage</SelectItem>
                      <SelectItem value="Fixed Amount">Fixed Amount</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium">Value</label>
                  <Input type="number" defaultValue={selectedDiscount.value} />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium">Usage Limit</label>
                  <Input type="number" defaultValue={selectedDiscount.usage_limit || ""} placeholder="Unlimited" />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium">Start Date</label>
                  <Input type="date" defaultValue={selectedDiscount.start_date} />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium">End Date</label>
                  <Input type="date" defaultValue={selectedDiscount.end_date || ""} />
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleClose} className="flex-1 bg-transparent">
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    console.log("[v0] Updating discount:", selectedDiscount.code)
                    handleClose()
                  }}
                  className="flex-1"
                >
                  Save Changes
                </Button>
              </div>
            </SheetContent>
          </Sheet>

          {/* View Usage Sheet */}
          <Sheet open={action === "usage"} onOpenChange={(open) => !open && handleClose()}>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Usage Statistics - {selectedDiscount.code}</SheetTitle>
                <SheetDescription>Detailed usage history and performance</SheetDescription>
              </SheetHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground">Total Uses</p>
                    <p className="text-2xl font-bold">{selectedDiscount.usage_count}</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground">Remaining</p>
                    <p className="text-2xl font-bold">
                      {selectedDiscount.usage_limit ? selectedDiscount.usage_limit - selectedDiscount.usage_count : "∞"}
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Recent Redemptions</h4>
                  {[
                    { date: "2024-01-20 14:32", customer: "john@example.com", order: "#1234", saved: "$15.00" },
                    { date: "2024-01-19 10:15", customer: "sarah@example.com", order: "#1230", saved: "$15.00" },
                    { date: "2024-01-18 16:45", customer: "mike@example.com", order: "#1225", saved: "$15.00" },
                  ].map((usage, i) => (
                    <div key={i} className="p-3 border rounded-lg text-sm">
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-medium">{usage.customer}</span>
                        <span className="text-emerald-600 font-bold">{usage.saved}</span>
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Order {usage.order}</span>
                        <span>{usage.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SheetContent>
          </Sheet>

          {/* Deactivate Dialog */}
          <Dialog open={action === "deactivate"} onOpenChange={(open) => !open && handleClose()}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Deactivate Discount Code</DialogTitle>
                <DialogDescription>
                  Are you sure you want to deactivate{" "}
                  <span className="font-mono font-bold">{selectedDiscount.code}</span>? This action will prevent
                  customers from using this code.
                </DialogDescription>
              </DialogHeader>
              <div className="p-4 bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-900 rounded-lg">
                <p className="text-sm text-amber-900 dark:text-amber-100">
                  This discount has been used <strong>{selectedDiscount.usage_count} times</strong>. Deactivating it
                  will not affect past orders.
                </p>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={handleClose}>
                  Cancel
                </Button>
                <Button variant="destructive" onClick={handleDeactivate}>
                  Deactivate
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </>
      )}
    </>
  )
}
