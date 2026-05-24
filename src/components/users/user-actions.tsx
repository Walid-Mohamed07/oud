"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Download, UserPlus, Filter } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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

export function UserActions() {
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  // Add User form state
  const [userForm, setUserForm] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    tier: "Bronze",
    role: "User",
  });

  // Filter state
  const [filters, setFilters] = useState({
    tiers: [] as string[],
    countries: [] as string[],
    spentMin: "",
    spentMax: "",
  });

  const handleAddUser = () => {
    if (!userForm.name || !userForm.email) {
      toast.error("Validation Error", {
        description: "Please fill in name and email.",
      });
      return;
    }

    toast.success("User Added", {
      description: `"${userForm.name}" has been added successfully.`,
    });
    setUserForm({
      name: "",
      email: "",
      phone: "",
      country: "",
      tier: "Bronze",
      role: "User",
    });
    setAddDialogOpen(false);
  };

  const toggleTier = (tier: string) => {
    setFilters((prev) => ({
      ...prev,
      tiers: prev.tiers.includes(tier)
        ? prev.tiers.filter((t) => t !== tier)
        : [...prev.tiers, tier],
    }));
  };

  const toggleCountry = (country: string) => {
    setFilters((prev) => ({
      ...prev,
      countries: prev.countries.includes(country)
        ? prev.countries.filter((c) => c !== country)
        : [...prev.countries, country],
    }));
  };

  const handleApplyFilters = () => {
    const activeFilters = [];
    if (filters.tiers.length)
      activeFilters.push(`${filters.tiers.length} tiers`);
    if (filters.countries.length)
      activeFilters.push(`${filters.countries.length} countries`);
    if (filters.spentMin || filters.spentMax) activeFilters.push("spent range");

    toast("Filters Applied", {
      description: activeFilters.length
        ? `Filtering by: ${activeFilters.join(", ")}`
        : "Showing all users",
    });
    setFilterOpen(false);
  };

  const handleClearFilters = () => {
    setFilters({ tiers: [], countries: [], spentMin: "", spentMax: "" });
    toast("Filters Cleared", {
      description: "Showing all users.",
    });
    setFilterOpen(false);
  };

  const handleExport = () => {
    toast("Export Started", {
      description: "User list is being exported as CSV.",
    });
  };

  const activeFilterCount =
    filters.tiers.length +
    filters.countries.length +
    (filters.spentMin || filters.spentMax ? 1 : 0);

  return (
    <div className="flex gap-2">
      {/* Filter Popover */}
      <Popover open={filterOpen} onOpenChange={setFilterOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="h-8 gap-1 bg-transparent"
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
              <h4 className="font-medium leading-none">Filter Users</h4>
              <p className="text-sm text-muted-foreground">
                Narrow down your user list
              </p>
            </div>

            <div className="grid gap-3">
              <div className="space-y-2">
                <Label className="text-sm font-medium">Loyalty Tier</Label>
                <div className="grid grid-cols-3 gap-2">
                  {["Gold", "Silver", "Bronze"].map((tier) => (
                    <div
                      key={tier}
                      className="flex items-center space-x-2 gap-2"
                    >
                      <Checkbox
                        id={`tier-${tier}`}
                        checked={filters.tiers.includes(tier)}
                        onCheckedChange={() => toggleTier(tier)}
                      />
                      <label htmlFor={`tier-${tier}`} className="text-sm">
                        {tier}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">Country</Label>
                <div className="grid grid-cols-2 gap-2">
                  {["UAE", "Saudi Arabia", "Kuwait", "Qatar"].map((country) => (
                    <div
                      key={country}
                      className="flex items-center space-x-2 gap-2"
                    >
                      <Checkbox
                        id={`country-${country}`}
                        checked={filters.countries.includes(country)}
                        onCheckedChange={() => toggleCountry(country)}
                      />
                      <label
                        htmlFor={`country-${country}`}
                        className="text-sm text-xs"
                      >
                        {country}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">Total Spent</Label>
                <div className="flex gap-2 items-center">
                  <Input
                    type="number"
                    placeholder="Min"
                    value={filters.spentMin}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        spentMin: e.target.value,
                      }))
                    }
                    className="h-8"
                  />
                  <span className="text-muted-foreground">-</span>
                  <Input
                    type="number"
                    placeholder="Max"
                    value={filters.spentMax}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        spentMax: e.target.value,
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
                className="flex-1 bg-transparent"
              >
                Clear
              </Button>
              <Button size="sm" onClick={handleApplyFilters} className="flex-1">
                Apply Filters
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      <Button
        variant="outline"
        size="sm"
        className="h-8 gap-1 bg-transparent"
        onClick={handleExport}
      >
        <Download className="h-3.5 w-3.5" />
        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
          Export
        </span>
      </Button>

      {/* Add User Dialog */}
      <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
        <DialogTrigger asChild>
          <Button size="sm" className="h-8 gap-1">
            <UserPlus className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Add User
            </span>
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[450px]">
          <DialogHeader>
            <DialogTitle>Add New User</DialogTitle>
            <DialogDescription>
              Create a new user profile manually.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="user-name">Full Name *</Label>
                <Input
                  id="user-name"
                  placeholder="Ahmed Al-Rashid"
                  value={userForm.name}
                  onChange={(e) =>
                    setUserForm((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="user-email">Email *</Label>
                <Input
                  id="user-email"
                  type="email"
                  placeholder="ahmed@example.com"
                  value={userForm.email}
                  onChange={(e) =>
                    setUserForm((prev) => ({
                      ...prev,
                      email: e.target.value,
                    }))
                  }
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="user-phone">Phone</Label>
                <Input
                  id="user-phone"
                  placeholder="+971 50 123 4567"
                  value={userForm.phone}
                  onChange={(e) =>
                    setUserForm((prev) => ({
                      ...prev,
                      phone: e.target.value,
                    }))
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="user-country">Country</Label>
                <Select
                  value={userForm.country}
                  onValueChange={(value) =>
                    setUserForm((prev) => ({ ...prev, country: value }))
                  }
                >
                  <SelectTrigger id="user-country">
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="UAE">UAE</SelectItem>
                    <SelectItem value="Saudi Arabia">Saudi Arabia</SelectItem>
                    <SelectItem value="Kuwait">Kuwait</SelectItem>
                    <SelectItem value="Qatar">Qatar</SelectItem>
                    <SelectItem value="Bahrain">Bahrain</SelectItem>
                    <SelectItem value="Oman">Oman</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="user-tier">Initial Loyalty Tier</Label>
              <Select
                value={userForm.tier}
                onValueChange={(value) =>
                  setUserForm((prev) => ({ ...prev, tier: value }))
                }
              >
                <SelectTrigger id="user-tier">
                  <SelectValue placeholder="Select tier" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Bronze">Bronze</SelectItem>
                  <SelectItem value="Silver">Silver</SelectItem>
                  <SelectItem value="Gold">Gold</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="user-role">Role</Label>
              <Select
                value={userForm.role}
                onValueChange={(value) =>
                  setUserForm((prev) => ({ ...prev, role: value }))
                }
              >
                <SelectTrigger id="user-role">
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Admin">Admin</SelectItem>
                  <SelectItem value="Manager">Manager</SelectItem>
                  <SelectItem value="User">User</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddUser}>Add User</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
