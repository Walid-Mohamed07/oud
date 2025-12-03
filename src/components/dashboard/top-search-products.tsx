import { Search } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface TopSearchProduct {
  id: number;
  name: string;
  searches: number;
  conversion: number;
}

interface TopSearchProductsProps {
  products: TopSearchProduct[];
}

export function TopSearchProducts({ products }: TopSearchProductsProps) {
  const maxSearches = Math.max(...products.map((p) => p.searches));

  return (
    <div className="space-y-4">
      {products.map((product, index) => (
        <div key={product.id} className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground w-4">
                {index + 1}
              </span>
              <Search className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">{product.name}</span>
            </div>
            <div className="text-right">
              <span className="text-sm text-muted-foreground">
                {product.searches.toLocaleString()} searches
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 pl-6">
            <Progress
              value={(product.searches / maxSearches) * 100}
              className="h-2 flex-1"
            />
            <span className="text-xs text-muted-foreground w-16 text-right">
              {product.conversion}% conv.
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
