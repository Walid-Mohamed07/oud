"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus } from "lucide-react"

export function CreateDiscountDialog() {
  const [open, setOpen] = useState(false)
  const [code, setCode] = useState("")
  const [type, setType] = useState("Percentage")
  const [value, setValue] = useState("")
  const [usageLimit, setUsageLimit] = useState("")

  const generateCode = () => {
    const randomCode = Math.random().toString(36).substring(2, 10).toUpperCase()
    setCode(randomCode)
  }

  const handleSubmit = () => {
    console.log("[v0] Creating discount:", { code, type, value, usageLimit })
    // TODO: Connect to Laravel API
    setOpen(false)
    // Reset form
    setCode("")
    setValue("")
    setUsageLimit("")
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Create Discount
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create New Discount</DialogTitle>
          <DialogDescription>Set up a new discount code or automated offer</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="code">Discount Code</Label>
            <div className="flex gap-2">
              <Input
                id="code"
                placeholder="SUMMER2024"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                className="flex-1"
              />
              <Button variant="outline" onClick={generateCode}>
                Generate
              </Button>
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="type">Discount Type</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger id="type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Percentage">Percentage Off</SelectItem>
                <SelectItem value="Fixed Amount">Fixed Amount Off</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="value">Value</Label>
            <Input
              id="value"
              type="number"
              placeholder={type === "Percentage" ? "10" : "20"}
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              {type === "Percentage" ? "Enter percentage (e.g., 10 for 10%)" : "Enter dollar amount"}
            </p>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="usage-limit">Usage Limit (Optional)</Label>
            <Input
              id="usage-limit"
              type="number"
              placeholder="Leave empty for unlimited"
              value={usageLimit}
              onChange={(e) => setUsageLimit(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="start-date">Start Date</Label>
              <Input id="start-date" type="date" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="end-date">End Date (Optional)</Label>
              <Input id="end-date" type="date" />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" placeholder="Internal notes about this discount..." rows={3} />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Create Discount</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
