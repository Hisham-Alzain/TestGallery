import { httpClient } from "@/lib/http-client";
import { useQuery } from "@tanstack/react-query";

  export const useMediByFilter = (filter_ids ,grade_filter_ids ) => {
    return useQuery({
        queryKey: ["media_filters", [filter_ids, grade_filter_ids ] ],
        async queryFn() {
            const response = await httpClient.post("/media-by-filters", {filter_ids , grade_filter_ids, });
            return response;
        },
        enabled: !!grade_filter_ids && !!filter_ids, // Only run the query if both filter ids are not empty
    });
};
