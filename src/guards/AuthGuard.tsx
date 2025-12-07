import { PropsWithChildren, useEffect } from "react";

import { useGetUser } from "@/utils/use-get-user";
import { useRouter } from "next/router";
import { toast } from "react-toastify";

export const AuthGuard = ({ children }: PropsWithChildren) => {
    const { user, isLoading } = useGetUser();
    const { push, isReady, pathname } = useRouter();

    useEffect(() => {
        if (!isReady || isLoading) return;
        if (!user) {
            toast.error("الرجاء تسجيل الدخول");
            push("/login");
        }
        // It's super important to ignore the line below, else the toast will appear as soon as the user clicks "Log Out"
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [push, isReady, pathname, isLoading]);

    if (!user) return null;
    return children;
};
