import { BaseResponse, PaginatedRequestProps, PaginatedResponse, httpClient } from "@/lib/http-client";
import { createQueryKeys } from "@lukemorales/query-key-factory";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AidDistribution, AidDistributionDetails } from "./aid-distribution-types";

type GetAidDistributionsRequest = PaginatedRequestProps & {
    dateOrder?: "date_desc" | "date_asc";
    types?: number[];
    /**
     * 1 => All
     * 2 => Ended
     * 3 => Not ended
     */
    ended?: number;
    /**
     * 1 => All
     * 2 => Paused
     * 3 => Not paused
     */
    paused?: number;
};

/**
 * Page and limit params are for beneficiaries inside this response.
 */
type GetAidDistributionDetailsRequest = PaginatedRequestProps & {
    id: string;
    /**
     * 1 => Beneficiaries who recieved the aid
     * 2 => Beneficiaries who didn't recieve the aid
     * null => All
     */
    filter: number | null;
};

const aidDistributionQueries = createQueryKeys("aidDistribution", {
    all: (props: GetAidDistributionsRequest = {}) => ({
        queryKey: [props],
        async queryFn() {
            if (!props.types?.length) delete props.types;

            const response = await httpClient.get<PaginatedResponse<AidDistribution>>("adminitration/aid", {
                params: { ...props, types: JSON.stringify(props.types) }
            });

            return response.data.data;
        }
    }),

    details: (props: GetAidDistributionDetailsRequest) => ({
        queryKey: [props],
        async queryFn() {
            const response = await httpClient.get<BaseResponse<AidDistributionDetails>>(
                "adminitration/aid/" + props.id,
                {
                    params: props
                }
            );

            return response.data.data;
        }
    })
});

type StartAidDistributionRequest = {
    all: boolean; // Containn all beneficiaries in this aid
    startDate: string;
    endDate: string;
    startHours: string;
    endHours: string;
    type: number;
    notes?: string;
    donations_list: number[];
    beneficiaries_list: number[];
};

export const useGetAidDistributions = (params: GetAidDistributionsRequest) => {
    return useQuery(aidDistributionQueries.all(params));
};

export const useGetAidDistributionDetails = (params: GetAidDistributionDetailsRequest) => {
    return useQuery({
        ...aidDistributionQueries.details(params),
        enabled: !!params.id
    });
};

export const useStartAidDistribution = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(params: StartAidDistributionRequest) {
            const response = await httpClient.post("adminitration/aid", params);
            await queryClient.invalidateQueries(aidDistributionQueries.all._def);

            return response.data;
        }
    });
};

export const usePauseOrResumeAidDistribution = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(id: number) {
            const response = await httpClient.get("adminitration/aid/pause/" + id);
            await queryClient.invalidateQueries(aidDistributionQueries.all._def);

            return response.data;
        }
    });
};

export const useEndAidDistribution = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(id: number) {
            const response = await httpClient.get("adminitration/aid/endAid/" + id);
            await queryClient.invalidateQueries(aidDistributionQueries.all._def);

            return response.data;
        }
    });
};

export const useRestartAidDistribution = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(id: number) {
            const response = await httpClient.get("adminitration/aid/restartAid/" + id);
            await queryClient.invalidateQueries(aidDistributionQueries.all._def);

            return response.data;
        }
    });
};

export const useDeleteAidDistribution = () => {
    const queryClient = useQueryClient();

    return useMutation({
        async mutationFn(id: number) {
            const response = await httpClient.delete("adminitration/aid/" + id);
            await queryClient.invalidateQueries(aidDistributionQueries.all._def);

            return response.data;
        }
    });
};
