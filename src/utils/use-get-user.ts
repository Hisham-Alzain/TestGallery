import { useAuthStore } from "@/modules/auth";
import { useEffect, useMemo, useState } from "react";

export const useGetUser = () => {
    const [isLoading, setIsLoading] = useState(true);
    const user = useAuthStore((state) => state.user);

    useEffect(() => setIsLoading(false), []);

    return useMemo(
        () => ({
            isLoading,
            user: isLoading ? undefined : user
        }),
        [isLoading, user]
    );
};
