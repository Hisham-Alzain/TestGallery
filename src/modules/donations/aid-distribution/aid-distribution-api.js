import { httpClient } from "@/lib/http-client";
import { createQueryKeys } from "@lukemorales/query-key-factory";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const aidDistributionQueries = createQueryKeys("aidDistribution", {
    all: (props = {}) => ({
        queryKey: [props],
        async queryFn() {
            if (!props.types?.length) delete props.types;

            const response = await httpClient.get("adminitration/aid", {
                params: { ...props, types: JSON.stringify(props.types) }
            });

            return response.data.data;
        }
    }),

    details: (props) => ({
        queryKey: [props],
        async queryFn() {
            const response = await httpClient.get(
                "adminitration/aid/" + props.id,
                {
                    params: props
                }
            );

            return response.data.data;
        }
    })
});

export const useGetAidDistributions = (params) => {
    return useQuery(aidDistributionQueries.all(params));
};

export const useGetAidDistributionDetails = (params) => {
    return useQuery({
        ...aidDistributionQueries.details(params),
        enabled: !!params.id
    });
};

export const useStartAidDistribution = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(params) {
            const response = await httpClient.post("adminitration/aid", params);
            await queryClient.invalidateQueries(aidDistributionQueries.all._def);

            return response.data;
        }
    });
};

export const usePauseOrResumeAidDistribution = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(id) {
            const response = await httpClient.get("adminitration/aid/pause/" + id);
            await queryClient.invalidateQueries(aidDistributionQueries.all._def);

            return response.data;
        }
    });
};

export const useEndAidDistribution = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(id) {
            const response = await httpClient.get("adminitration/aid/endAid/" + id);
            await queryClient.invalidateQueries(aidDistributionQueries.all._def);

            return response.data;
        }
    });
};

export const useRestartAidDistribution = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(id) {
            const response = await httpClient.get("adminitration/aid/restartAid/" + id);
            await queryClient.invalidateQueries(aidDistributionQueries.all._def);

            return response.data;
        }
    });
};

export const useDeleteAidDistribution = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(id) {
            const response = await httpClient.delete("adminitration/aid/" + id);
            await queryClient.invalidateQueries(aidDistributionQueries.all._def);

            return response.data;
        }
    });
};
