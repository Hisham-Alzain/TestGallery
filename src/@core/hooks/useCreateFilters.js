import { useQuery } from "@tanstack/react-query";
import { httpClient } from "@/lib/http-client";

  export const useCreateFilters = (name , parent_id ,years_filter_id ) => {

    return useQuery({
      queryKey: ["newfilter", name , parent_id , years_filter_id],
      async queryFn() {
        const response = await httpClient.post("/admin/create/filter", { name , parent_id , years_filter_id  });
        return response;
      },
      enabled: !!name && !!parent_id && !!years_filter_id , // Only run the query if filterId is not empty
    });
  };
