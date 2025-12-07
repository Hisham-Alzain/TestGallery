import { useAuthStore } from "@/modules/auth/auth-store";
import { useMutation } from "@tanstack/react-query";

export const useLogout = () => {
    const setUser = useAuthStore((state) => state.setUser);

    return useMutation({
        mutationFn: async () => {
            setUser(undefined);
        }
    });
};
