import { PropsWithChildren } from "react";

import BaseLayout from "@/@core/layouts/BaseLayout";
import VerticalNavItems from "@/@core/layouts/navigation-items";
import { Theme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useSettings } from "src/@core/hooks/useSettings";
import VerticalAppBarContent from "./AppBarContent";

const UserLayout = ({ children }: PropsWithChildren) => {
    const { settings, saveSettings } = useSettings();

    /**
     *  The below variable will hide the current layout menu at given screen size.
     *  The menu will be accessible from the Hamburger icon only (Vertical Overlay Menu).
     *  You can change the screen size from which you want to hide the current layout menu.image.png
     *  Please refer useMediaQuery() hook: https://mui.com/components/use-media-query/,
     *  to know more about what values can be passed to this hook.
     *  ! Do not change this value unless you know what you are doing. It can break the template.
     */
    const hidden = useMediaQuery((theme: Theme) => theme.breakpoints.down("lg"), {
        ssrMatchMedia(query) {
            return {
                matches: false
            };
        }
    });

    return (
        <BaseLayout
            hidden={hidden}
            settings={settings}
            saveSettings={saveSettings}
            verticalNavItems={VerticalNavItems()}
            verticalAppBarContent={(
                props // AppBar Content
            ) => (
                <VerticalAppBarContent
                    hidden={hidden}
                    settings={settings}
                    saveSettings={saveSettings}
                    toggleNavVisibility={props.toggleNavVisibility}
                />
            )}
        >
            {children}
        </BaseLayout>
    );
};

export default UserLayout;
