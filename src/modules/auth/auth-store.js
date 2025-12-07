import { create } from "zustand";

export const useAuthStore = create()((set) => ({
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
            user: JSON.parse(user)
        });
    }
}
