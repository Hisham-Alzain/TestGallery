import { httpClient } from "@/lib/http-client";
import { useQuery } from "@tanstack/react-query";

  export const useFilters = (years_filter_id) => {
    return useQuery({
      queryKey: ["filters", years_filter_id],
      async queryFn() {
        const response = await httpClient.post("/filters", { years_filter_id });
        return response;
      },
      enabled: !!years_filter_id, // Only run the query if filterId is not empty
    });
  };
