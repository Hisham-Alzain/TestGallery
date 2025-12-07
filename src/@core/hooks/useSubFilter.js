import { httpClient } from "@/lib/http-client";
import { useQuery } from "@tanstack/react-query";

  export const useSubFilter = (parent_id ,years_filter_id ) => {
    return useQuery({
        queryKey: ["sub_filters", [parent_id, years_filter_id ] ],
        async queryFn() {
            const response = await httpClient.post("/sub_filter", {parent_id , years_filter_id, });
            return response;
        },
        enabled: !!years_filter_id && !!parent_id, // Only run the query if both filter ids are not empty
    });
};
