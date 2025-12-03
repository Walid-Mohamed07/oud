import Image from "next/image";
import { TrendingUp, TrendingDown } from "lucide-react";

interface TopSellingProduct {
  id: number;
  name: string;
  image: string;
  sales: number;
  revenue: number;
  trend: number;
}

interface TopSellingProductsProps {
  products: TopSellingProduct[];
}

export function TopSellingProducts({ products }: TopSellingProductsProps) {
  return (
    <div className="space-y-4">
      {products.map((product, index) => (
        <div key={product.id} className="flex items-center gap-4">
          <span className="text-sm font-medium text-muted-foreground w-4">
            {index + 1}
          </span>
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            width={40}
            height={40}
            className="rounded-md object-cover"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{product.name}</p>
            <p className="text-xs text-muted-foreground">
              {product.sales} sold
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium">
              ${product.revenue.toLocaleString()}
            </p>
            <div
              className={`flex items-center justify-end gap-1 text-xs ${
                product.trend >= 0 ? "text-emerald-600" : "text-red-600"
              }`}
            >
              {product.trend >= 0 ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              {Math.abs(product.trend)}%
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
