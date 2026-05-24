import { useQuery } from "@tanstack/react-query";
import { getDiscounts } from "@/lib/api";

export function useDiscounts() {
  return useQuery({
    queryKey: ["discounts"],
    queryFn: getDiscounts,
  });
}
