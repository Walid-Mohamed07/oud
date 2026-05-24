"use client";

import { useDiscounts } from "@/hooks/useDiscounts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tag, Filter } from "lucide-react";
import { DiscountsTable } from "@/components/discounts/discounts-table";
import { CreateDiscountDialog } from "@/components/discounts/create-discount-dialog";

export default function DiscountsPage() {
  const { data: discounts = [], isLoading } = useDiscounts();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex flex-col gap-4 md:gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Discounts & Offers
          </h1>
          <p className="text-muted-foreground">
            Manage discount codes and automated offers
          </p>
        </div>
        <CreateDiscountDialog />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Discounts
            </CardTitle>
            <Tag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {discounts.filter((d) => d.status === "Active").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Currently running campaigns
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Usage</CardTitle>
            <Filter className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {discounts.reduce((acc, curr) => acc + curr.usage_count, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Redemptions across all codes
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Scheduled</CardTitle>
            <Tag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {discounts.filter((d) => d.status === "Scheduled").length}
            </div>
            <p className="text-xs text-muted-foreground">Upcoming campaigns</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Discount Codes</CardTitle>
        </CardHeader>
        <CardContent>
          <DiscountsTable discounts={discounts} />
        </CardContent>
      </Card>
    </div>
  );
}
