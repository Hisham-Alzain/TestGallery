import { httpClient } from "@/lib/http-client";
import { useAuthStore } from "@/modules/auth/auth-store";
import { useMutation } from "@tanstack/react-query";

type LoginCredentials = {
    /** Email or phonenumber */
    username: string;
    password: string;
};

export const useLogin = () => {
    const setUser = useAuthStore((state) => state.setUser);

    return useMutation({
        mutationFn: async (credentials: LoginCredentials) => {
            const response = await httpClient.post("/login", {
                username: credentials.username,
                password: credentials.password,
            });

            setUser(response.data?.data);
        },
        onSuccess(data, variables, context) {

        }
    });
};
