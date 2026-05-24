import { useQuery } from "@tanstack/react-query";
import { getReportsData } from "@/lib/api";

export function useReportsData() {
  return useQuery({
    queryKey: ["reportsData"],
    queryFn: getReportsData,
  });
}
