"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { StatusBadge } from "@/components/ui/status-badge"
import { Card, CardContent } from "@/components/ui/card"
import { Search, Plus } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

interface GiftCard {
  id: number
  code: string
  recipient: string
  initial_value: number
  current_balance: number
  expiry: string
  status: string
}

interface GiftCardsTabProps {
  giftCards: GiftCard[]
}

export function GiftCardsTab({ giftCards }: GiftCardsTabProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [open, setOpen] = useState(false)
  const [recipientEmail, setRecipientEmail] = useState("")
  const [amount, setAmount] = useState("")
  const [message, setMessage] = useState("")

  const filteredGiftCards = giftCards.filter(
    (card) =>
      card.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.recipient.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const generateCode = () => {
    return "GC-" + Math.random().toString(36).substring(2, 10).toUpperCase()
  }

  const handleIssueGiftCard = () => {
    const newCode = generateCode()
    console.log("[v0] Issuing gift card:", { code: newCode, recipientEmail, amount, message })
    // TODO: Connect to Laravel API
    setOpen(false)
    // Reset form
    setRecipientEmail("")
    setAmount("")
    setMessage("")
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground rtl:left-auto rtl:right-2.5" />
          <Input
            type="search"
            placeholder="Search gift cards..."
            className="pl-8 rtl:pl-4 rtl:pr-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Issue Gift Card
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Issue New Gift Card</DialogTitle>
              <DialogDescription>Create and send a gift card to a customer</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="recipient">Recipient Email</Label>
                <Input
                  id="recipient"
                  type="email"
                  placeholder="customer@example.com"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="amount">Gift Card Amount</Label>
                <Select value={amount} onValueChange={setAmount}>
                  <SelectTrigger id="amount">
                    <SelectValue placeholder="Select amount" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="25">$25</SelectItem>
                    <SelectItem value="50">$50</SelectItem>
                    <SelectItem value="100">$100</SelectItem>
                    <SelectItem value="150">$150</SelectItem>
                    <SelectItem value="200">$200</SelectItem>
                    <SelectItem value="custom">Custom Amount</SelectItem>
                  </SelectContent>
                </Select>
                {amount === "custom" && <Input type="number" placeholder="Enter custom amount" className="mt-2" />}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="expiry">Expiry Date</Label>
                <Input
                  id="expiry"
                  type="date"
                  defaultValue={new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="message">Personal Message (Optional)</Label>
                <Textarea
                  id="message"
                  placeholder="Add a personal message for the recipient..."
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
              <div className="p-4 bg-muted rounded-lg space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Gift Card Value:</span>
                  <span className="font-bold">${amount || "0"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Processing Fee:</span>
                  <span className="font-bold">$0.00</span>
                </div>
                <div className="flex justify-between text-sm pt-2 border-t">
                  <span className="font-medium">Total:</span>
                  <span className="font-bold text-lg">${amount || "0"}</span>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleIssueGiftCard} disabled={!recipientEmail || !amount}>
                Issue Gift Card
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Card Code</TableHead>
                <TableHead>Recipient</TableHead>
                <TableHead>Initial Value</TableHead>
                <TableHead>Balance</TableHead>
                <TableHead>Expiry</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredGiftCards.map((card) => (
                <TableRow key={card.id}>
                  <TableCell className="font-mono">{card.code}</TableCell>
                  <TableCell>{card.recipient}</TableCell>
                  <TableCell>${card.initial_value}</TableCell>
                  <TableCell className="font-bold">${card.current_balance}</TableCell>
                  <TableCell>{card.expiry}</TableCell>
                  <TableCell>
                    <StatusBadge status={card.status} />
                  </TableCell>
                </TableRow>
              ))}
              {filteredGiftCards.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                    No gift cards found matching "{searchQuery}"
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
