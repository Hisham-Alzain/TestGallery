import { ReactNode, useState } from "react";

import Box from "@mui/material/Box";
import List from "@mui/material/List";
import { useTheme } from "@mui/material/styles";

import { Settings } from "src/@core/context/settingsContext";
import { VerticalNavItemsType } from "src/@core/layouts/types";

import NavigationItemsList from "./NavigationItemsList";

import Image from "next/image";
import Link from "next/link";

import { useAuthStore } from "@/modules/auth/auth-store";
import { useGetUser } from "@/utils/use-get-user";
import { Button, Typography } from "@mui/material";
import { useRouter } from "next/router";
import Drawer from "./Drawer";
import { useMediByFilter } from "@/@core/hooks/useMediByFilter";
import { useParentIDStore } from "@/@core/components/store/useParentIDStore";
import { shallow } from "zustand/shallow";
import { useGradeStore } from "@/@core/components/store/useGradeStore";
import { useMediaDataStore } from "@/@core/components/store/useMediaDataStore";
import useShowDefaultStore from "@/@core/components/store/useShowDefaultStore";
import useDownload from "@/@core/components/store/useDownload";

interface Props {
    hidden: boolean;
    navWidth: number;
    settings: Settings;
    children: ReactNode;
    navVisible: boolean;
    toggleNavVisibility: () => void;
    hideSidebar: () => void;
    setNavVisible: (value: boolean) => void;
    verticalNavItems?: VerticalNavItemsType;
    saveSettings: (values: Settings) => void;
    verticalNavMenuContent?: (props?: any) => ReactNode;
}

export const Sidebar = (props: Props) => {
    const { hidden, verticalNavMenuContent: userVerticalNavMenuContent } = props;

    const showDefault = useShowDefaultStore((state) => state.showDefault);
    const setShowDefault = useShowDefaultStore((state) => state.setShowDefault);

    const [groupActive, setGroupActive] = useState<string[]>([]);
    const [currentActiveGroup, setCurrentActiveGroup] = useState<string[]>([]);

    const theme = useTheme();
    const { user, isLoading: isUserLoading } = useGetUser();

    const router = useRouter();
    const setUser = useAuthStore((state) => state.setUser);
    const [selectedMedia1, setSelectedMedia1] = useState(null);
    const [selectedMedia2, setSelectedMedia2] = useState(null);

    const { data: media_filters , isLoading } = useMediByFilter(selectedMedia1, selectedMedia2);
    const setMediaData = useMediaDataStore((state) => state.setMediaData);
    const setShowDefaultDownload = useDownload((state) => state.setShowDefault);

// Update the Zustand store with the media data
    setMediaData(media_filters);

    const selectedGradeTagsIds = useGradeStore((state) => state.selectedGradeTags);
    const selectedFilterIds = useParentIDStore((state) => state.selectedFilterIds, shallow);
    const handleSearch = () => {
        // Call the custom hooks with updated values
        // This will trigger a re-render and fetch the media data based on the updated values

        setSelectedMedia1(selectedFilterIds);
        setSelectedMedia2(selectedGradeTagsIds);
        setShowDefault(false);
        setShowDefaultDownload(false)

    };

    return (
        <Drawer {...props}>
            <Box sx={{ height: "100%", position: "relative", overflowY: "auto" }}>
                <Box
                    sx={{
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between"
                    }}
                >
                    {userVerticalNavMenuContent ? (
                        userVerticalNavMenuContent(props)
                    ) : (
                        <List className='nav-items' sx={{ transition: "padding .25s ease", pr: 4.5 }}>
                            <NavigationItemsList
                                groupActive={groupActive}
                                setGroupActive={setGroupActive}
                                currentActiveGroup={currentActiveGroup}
                                setCurrentActiveGroup={setCurrentActiveGroup}
                                {...props}
                            />
                        </List>
                    )}
                </Box>
            </Box>
            <Button
                variant='outlined'
                color='secondary'
                sx={{ mt: "auto", mx: 4, mb: 6 }}
                onClick={handleSearch}
            >
                ابحث
            </Button>

            {/* <Button
                variant='outlined'
                color='secondary'
                sx={{ mt: "auto", mx: 4, mb: 6 }}
                onClick={() => {
                    router.push("/login");
                    setUser(undefined);
                }}
            >
                تسجيل الخروج
            </Button> */}
        </Drawer>
    );
};
