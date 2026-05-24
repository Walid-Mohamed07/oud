import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Order } from "@/lib/api";

interface RecentOrdersProps {
  orders: Order[];
}

export function RecentOrders({ orders }: RecentOrdersProps) {
  return (
    <div className="space-y-8">
      {orders.map((order) => (
        <div key={order.id} className="flex items-center">
          <Avatar className="h-9 w-9">
            <AvatarImage src="/avatars/01.png" alt="Avatar" />
            <AvatarFallback>
              {order.user.substring(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">{order.user}</p>
            <p className="text-sm text-muted-foreground">{order.id}</p>
          </div>
          <div className="ml-auto font-medium">+${order.amount.toFixed(2)}</div>
        </div>
      ))}
    </div>
  );
}
