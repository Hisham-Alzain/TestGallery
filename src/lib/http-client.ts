import { useAuthStore } from "@/modules/auth/auth-store";
import axios, { AxiosError } from "axios";
import { Filter } from "../@core/hooks/useFilters";

export const BASE_BACKEND_URL = "http://127.0.0.1:8000";
// export const BASE_BACKEND_URL = "http://localhost:8000";

export const httpClient = axios.create({
    baseURL: BASE_BACKEND_URL + "/api",
    headers: {
        Accept: "application/json",
    }
});

export type PaginatedRequestProps = {
    page?: number;
    skip?: number;
    limit?: number;
};

export type PaginatedResponse<T> = {
    data: {
        items: T[];
        data?: T[];
        last_page: number;
        total: number;
        perPage: number;
        currentPage: number;
    };
};

export type BaseResponse<T> = {
    [x: string]: any;
    length: number;
    message?: Filter[] ;
    data: T;
};

/**
 * Response interceptors are defined using Tanstack Query's Cache objects
 */
httpClient.interceptors.request.use(
    (config) => {
        const user = useAuthStore.getState().user;
        if (user) config.headers.Authorization = `Bearer ${user.token}`;
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export const getAxiosErrorMessage = (error: AxiosError<any>): string => {
    return error.response?.data?.message ?? "حدث خطأ ما";
};
