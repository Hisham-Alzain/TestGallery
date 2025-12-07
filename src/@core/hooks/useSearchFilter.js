import { httpClient } from "@/lib/http-client";
import { useQuery } from "@tanstack/react-query";

  export const useSearchFilter = (name ) => {
    return useQuery({
        queryKey: ["nameMedia_filters", [name] ],
        async queryFn() {
            const response = await httpClient.post("/media-by-name", {name});
            return response;
        },
        enabled: !!name, // Only run the query if both filter ids are not empty
    });
};
