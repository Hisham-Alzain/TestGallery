import { create } from "zustand";
import { useAbilityStore } from "../acl/ability-store";

interface AuthState {
    user?: {
        name: string;
        user_id: number;
        token: string;
        account_name: string;
    };
    setUser: (user: AuthState["user"] | undefined) => void;
}

export const useAuthStore = create<AuthState>()((set) => ({
    user: undefined,
    setUser: (user) => {
        if (user) {
            window.localStorage.setItem("association_user", JSON.stringify(user));
        } else {
            window.localStorage.setItem("association_user", "");
        }

        // if (user?.abilities) {
        //     useAbilityStore.getState().updateAbility(user.abilities.map((item) => item.toString()));
        // }

        set({ user });
    }
}));

if (typeof window !== "undefined") {
    const user = window.localStorage.getItem("association_user");
    if (user) {
        useAuthStore.setState({
            user: JSON.parse(user as any)
        });
    }
}
