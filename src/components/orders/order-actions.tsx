"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Filter, Download } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function OrderActions() {
  const [filterOpen, setFilterOpen] = useState(false);

  // Filter state
  const [filters, setFilters] = useState({
    status: [] as string[],
    paymentMethod: "",
    dateFrom: "",
    dateTo: "",
    amountMin: "",
    amountMax: "",
  });

  const toggleStatus = (status: string) => {
    setFilters((prev) => ({
      ...prev,
      status: prev.status.includes(status)
        ? prev.status.filter((s) => s !== status)
        : [...prev.status, status],
    }));
  };

  const handleApplyFilters = () => {
    const activeFilters = [];
    if (filters.status.length)
      activeFilters.push(`${filters.status.length} statuses`);
    if (filters.paymentMethod) activeFilters.push(filters.paymentMethod);
    if (filters.dateFrom || filters.dateTo) activeFilters.push("date range");
    if (filters.amountMin || filters.amountMax)
      activeFilters.push("amount range");

    toast("Filters Applied", {
      description: activeFilters.length
        ? `Filtering by: ${activeFilters.join(", ")}`
        : "Showing all orders",
    });
    setFilterOpen(false);
  };

  const handleClearFilters = () => {
    setFilters({
      status: [],
      paymentMethod: "",
      dateFrom: "",
      dateTo: "",
      amountMin: "",
      amountMax: "",
    });
    toast("Filters Cleared", {
      description: "Showing all orders.",
    });
    setFilterOpen(false);
  };

  const handleExport = () => {
    toast("Export Started", {
      description: "Your order report is downloading as CSV.",
    });
  };

  const activeFilterCount =
    filters.status.length +
    (filters.paymentMethod ? 1 : 0) +
    (filters.dateFrom || filters.dateTo ? 1 : 0) +
    (filters.amountMin || filters.amountMax ? 1 : 0);

  return (
    <div className="flex gap-2">
      {/* Filter Popover */}
      <Popover open={filterOpen} onOpenChange={setFilterOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="h-8 gap-1 bg-transparent cursor-pointer"
          >
            <Filter className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Filter
            </span>
            {activeFilterCount > 0 && (
              <span className="ml-1 rounded-full bg-primary px-1.5 text-xs text-primary-foreground">
                {activeFilterCount}
              </span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80" align="end">
          <div className="grid gap-4">
            <div className="space-y-2">
              <h4 className="font-medium leading-none">Filter Orders</h4>
              <p className="text-sm text-muted-foreground">
                Narrow down your order list
              </p>
            </div>

            <div className="grid gap-3">
              <div className="space-y-2">
                <Label className="text-sm font-medium">Order Status</Label>
                <div className="grid grid-cols-2 gap-2">
                  {["Completed", "Processing", "Pending", "Cancelled"].map(
                    (status) => (
                      <div
                        key={status}
                        className="flex items-center space-x-2 gap-2"
                      >
                        <Checkbox
                          id={`order-status-${status}`}
                          checked={filters.status.includes(status)}
                          onCheckedChange={() => toggleStatus(status)}
                        />
                        <label
                          htmlFor={`order-status-${status}`}
                          className="text-sm"
                        >
                          {status}
                        </label>
                      </div>
                    )
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">Payment Method</Label>
                <Select
                  value={filters.paymentMethod}
                  onValueChange={(value) =>
                    setFilters((prev) => ({ ...prev, paymentMethod: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All methods" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Methods</SelectItem>
                    <SelectItem value="Credit Card">Credit Card</SelectItem>
                    <SelectItem value="PayPal">PayPal</SelectItem>
                    <SelectItem value="Apple Pay">Apple Pay</SelectItem>
                    <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">Date Range</Label>
                <div className="flex flex-col gap-2">
                  <Input
                    type="date"
                    value={filters.dateFrom}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        dateFrom: e.target.value,
                      }))
                    }
                    className="h-8"
                  />
                  <span className="text-muted-foreground">-</span>
                  <Input
                    type="date"
                    value={filters.dateTo}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        dateTo: e.target.value,
                      }))
                    }
                    className="h-8"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">Amount Range</Label>
                <div className="flex gap-2 items-center">
                  <Input
                    type="number"
                    placeholder="Min"
                    value={filters.amountMin}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        amountMin: e.target.value,
                      }))
                    }
                    className="h-8"
                  />
                  <span className="text-muted-foreground">-</span>
                  <Input
                    type="number"
                    placeholder="Max"
                    value={filters.amountMax}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        amountMax: e.target.value,
                      }))
                    }
                    className="h-8"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleClearFilters}
                className="flex-1 bg-transparent cursor-pointer"
              >
                Clear
              </Button>
              <Button
                size="sm"
                onClick={handleApplyFilters}
                className="flex-1 cursor-pointer"
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      <Button size="sm" className="h-8 gap-1" onClick={handleExport}>
        <Download className="h-3.5 w-3.5" />
        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap cursor-pointer">
          Export
        </span>
      </Button>
    </div>
  );
}
