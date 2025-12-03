import { getAnalytics, getRecentOrders } from "@/lib/api";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Overview } from "@/components/dashboard/overview";
import { RecentOrders } from "@/components/dashboard/recent-orders";
import {
  DollarSign,
  Users,
  CreditCard,
  Activity,
  TrendingUp,
  Search,
} from "lucide-react";
import { TopSellingProducts } from "@/components/dashboard/top-selling-products";
import { TopSearchProducts } from "@/components/dashboard/top-search-products";
import Image from "next/image";

export default async function DashboardPage() {
  const analytics = await getAnalytics();
  const recentOrders = await getRecentOrders();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold md:text-2xl">Dashboard</h1>
      </div>

      {/* Key Metrics - Epic 21 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${analytics.revenue.total.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              +{analytics.revenue.growth}% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Orders</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{analytics.orders.total}</div>
            <p className="text-xs text-muted-foreground">
              +{analytics.orders.growth}% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Customers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              +{analytics.customers.total}
            </div>
            <p className="text-xs text-muted-foreground">
              +{analytics.customers.growth}% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Now</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{analytics.activeNow}</div>
            <p className="text-xs text-muted-foreground">
              +201 since last hour
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="relative w-full h-72">
        <Image
          src="/assets/images/dashboard1.jpg"
          alt="Dashboard Hero"
          fill
          className="object-cover rounded-lg"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Overview</CardTitle>
            <CardDescription>
              Revenue breakdown for the current year.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <Overview data={analytics.revenue.history} />
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>
              You made {analytics.orders.total} sales this month.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RecentOrders orders={recentOrders} />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              <CardTitle>Top Selling Products</CardTitle>
            </div>
            <CardDescription>
              Best performing products by revenue this month.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TopSellingProducts products={analytics.topSellingProducts} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Search className="h-5 w-5 text-primary" />
              <CardTitle>Top Search Products</CardTitle>
            </div>
            <CardDescription>
              Most searched products and their conversion rates.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TopSearchProducts products={analytics.topSearchProducts} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
