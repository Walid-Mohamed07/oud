import { useQuery } from "@tanstack/react-query";
import { getLoyaltyData } from "@/lib/api";

export function useLoyaltyData() {
  return useQuery({
    queryKey: ["loyaltyData"],
    queryFn: getLoyaltyData,
  });
}
