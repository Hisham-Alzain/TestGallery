import { AppSubjects, useAbilityStore } from "@/modules/acl/ability-store";
import { useRouter } from "next/router";
import { PropsWithChildren } from "react";
import { toast } from "react-toastify";

export const AbilityGuard = ({ subject, children }: PropsWithChildren<{ subject?: AppSubjects }>) => {
    const canUser = useAbilityStore((state) => state.canUser);
    const router = useRouter();

    // if (!subject || router.pathname == "/" || router.pathname == "/login" || canUser("manage", subject))
    //     return children;
    // else {
    //     router.replace("/");
    //     toast.error("لا يمكنك الوصول لهذه الصفحة!");
    // }

    return children;
};
