"use client";

import { useState, useEffect } from "react";
import { getUsers } from "@/lib/api";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  MoreHorizontal,
  Search,
  UserPlus,
  Download,
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { UserActions } from "@/components/users/user-actions";
import { getRoleColor, getTierColor } from "@/lib/utils";

type User = {
  id: string;
  name: string;
  email: string;
  country: string;
  phone: string;
  tier: string;
  totalOrders: number;
  loyaltyPoints: number;
  totalSpent: number;
  role: string;
};

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [ordersDialogOpen, setOrdersDialogOpen] = useState(false);
  const [pointsDialogOpen, setPointsDialogOpen] = useState(false);
  const [messageDialogOpen, setMessageDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [pointsAdjustment, setPointsAdjustment] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    getUsers().then((data) => {
      setUsers(data);
      setLoading(false);
    });
  }, []);

  const handleViewProfile = (user: User) => {
    setSelectedUser(user);
    setProfileDialogOpen(true);
  };

  const handleViewOrders = (user: User) => {
    setSelectedUser(user);
    setOrdersDialogOpen(true);
  };

  const handleAdjustPoints = (user: User) => {
    setSelectedUser(user);
    setPointsAdjustment("");
    setPointsDialogOpen(true);
  };

  const handleConfirmPointsAdjustment = () => {
    if (!selectedUser || !pointsAdjustment) return;

    const adjustment = Number.parseInt(pointsAdjustment);
    const newPoints = selectedUser.loyaltyPoints + adjustment;

    setUsers(
      users.map((c) =>
        c.id === selectedUser.id ? { ...c, loyaltyPoints: newPoints } : c
      )
    );
    setPointsDialogOpen(false);
    // toast({
    //   title: "Points Adjusted",
    //   description: `${selectedUser.name}'s loyalty points have been ${
    //     adjustment > 0 ? "increased" : "decreased"
    //   } by ${Math.abs(adjustment)}.`,
    // });
  };

  const handleSendMessage = (user: User) => {
    setSelectedUser(user);
    setMessage("");
    setMessageDialogOpen(true);
  };

  const handleConfirmSendMessage = () => {
    if (!selectedUser || !message) return;

    setMessageDialogOpen(false);
    // toast({
    //   title: "Message Sent",
    //   description: `Your message has been sent to ${selectedUser.name}.`,
    // });
    setMessage("");
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold md:text-2xl">Users</h1>
          <div className="flex items-center justify-between">
            <UserActions />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{users.length}</div>
              <p className="text-xs text-muted-foreground">Active accounts</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Revenue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                $
                {users
                  .reduce((sum, c) => sum + c.totalSpent, 0)
                  .toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">From all users</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Avg Order Value
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                $
                {(
                  users.reduce((sum, c) => sum + c.totalSpent, 0) /
                  users.reduce((sum, c) => sum + c.totalOrders, 0)
                ).toFixed(2)}
              </div>
              <p className="text-xs text-muted-foreground">Per transaction</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Gold Members
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {users.filter((c) => c.tier === "Gold").length}
              </div>
              <p className="text-xs text-muted-foreground">Top tier users</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>User Directory</CardTitle>
            <CardDescription>
              View and manage your user base and loyalty tiers.
            </CardDescription>
            <div className="mt-4">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search users by name, email, or phone..."
                  className="pl-8"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-left">User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead className="hidden md:table-cell">
                    Country
                  </TableHead>
                  <TableHead className="hidden lg:table-cell">Phone</TableHead>
                  <TableHead>Tier</TableHead>
                  <TableHead className="hidden md:table-cell">Orders</TableHead>
                  <TableHead className="hidden lg:table-cell">Points</TableHead>
                  <TableHead className="">Total Spent</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="text-left">
                      <div className="flex flex-col">
                        <span className="font-medium">{user.name}</span>
                        <span className="text-xs text-muted-foreground">
                          {user.email}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getRoleColor(user.role)}>
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {user.country}
                    </TableCell>
                    <TableCell className="hidden lg:table-cell text-sm">
                      {user.phone}
                    </TableCell>
                    <TableCell>
                      <Badge className={getTierColor(user.tier)}>
                        {user.tier}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {user.totalOrders}
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      {user.loyaltyPoints.toLocaleString()}
                    </TableCell>
                    <TableCell className="font-medium text-center">
                      ${user.totalSpent.toLocaleString()}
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
                            onClick={() => handleViewProfile(user)}
                          >
                            View Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleViewOrders(user)}
                          >
                            View Orders
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleAdjustPoints(user)}
                          >
                            Adjust Points
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleSendMessage(user)}
                          >
                            Send Message
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Dialog open={profileDialogOpen} onOpenChange={setProfileDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>User Profile</DialogTitle>
            <DialogDescription>Complete user information</DialogDescription>
          </DialogHeader>
          {selectedUser && (
            <div className="grid gap-4 py-4">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-2xl font-semibold">
                  {selectedUser.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{selectedUser.name}</h3>
                  <div className="flex items-center gap-2">
                    <Badge className={getRoleColor(selectedUser.role)}>
                      {selectedUser.role}
                    </Badge>
                    <Badge className={getTierColor(selectedUser.tier)}>
                      {selectedUser.tier} Member
                    </Badge>
                  </div>
                </div>
              </div>
              <Separator />
              <div className="grid gap-3">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{selectedUser.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{selectedUser.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{selectedUser.country}</span>
                </div>
              </div>
              <Separator />
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold">
                    {selectedUser.totalOrders}
                  </p>
                  <p className="text-xs text-muted-foreground">Orders</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">
                    {selectedUser.loyaltyPoints.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground">Points</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">
                    ${selectedUser.totalSpent.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground">Spent</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={ordersDialogOpen} onOpenChange={setOrdersDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Order History - {selectedUser?.name}</DialogTitle>
            <DialogDescription>Recent orders from this user</DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 py-4">
            {/* Mock order data */}
            {[
              {
                id: "ORD-2024-001",
                date: "2024-01-15",
                amount: 299.97,
                status: "Completed",
              },
              {
                id: "ORD-2024-045",
                date: "2024-01-10",
                amount: 89.99,
                status: "Processing",
              },
              {
                id: "ORD-2023-892",
                date: "2023-12-28",
                amount: 149.99,
                status: "Completed",
              },
            ].map((order) => (
              <Card key={order.id}>
                <CardContent className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <ShoppingBag className="h-8 w-8 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{order.id}</p>
                      <p className="text-sm text-muted-foreground">
                        {order.date}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">${order.amount}</p>
                    <Badge variant="outline" className="mt-1">
                      {order.status}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={pointsDialogOpen} onOpenChange={setPointsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Adjust Loyalty Points</DialogTitle>
            <DialogDescription>
              {selectedUser?.name} currently has{" "}
              {selectedUser?.loyaltyPoints.toLocaleString()} points
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="points">Points Adjustment</Label>
              <Input
                id="points"
                type="number"
                placeholder="Enter positive or negative number"
                value={pointsAdjustment}
                onChange={(e) => setPointsAdjustment(e.target.value)}
              />
              <p className="text-sm text-muted-foreground">
                Use positive numbers to add points, negative to deduct
              </p>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => setPointsDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleConfirmPointsAdjustment}>
              Adjust Points
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={messageDialogOpen} onOpenChange={setMessageDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Send Message</DialogTitle>
            <DialogDescription>
              Send a message to {selectedUser?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="recipient">To</Label>
              <Input
                id="recipient"
                value={selectedUser?.email || ""}
                disabled
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Type your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => setMessageDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleConfirmSendMessage}>Send Message</Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
