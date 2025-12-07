import { useQuery } from "@tanstack/react-query";
import { httpClient } from "@/lib/http-client";

  export const useGradeFilters = (years_filter_id) => {

    return useQuery({
      queryKey: ["grades_filter", years_filter_id],
      async queryFn() {
        const response = await httpClient.post("/grade_filter", { years_filter_id });
        return response;
      },
      enabled: !!years_filter_id, // Only run the query if filterId is not empty
    });
  };
