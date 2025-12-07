import { useState } from "react";

import Box from "@mui/material/Box";
import Fab from "@mui/material/Fab";

import ArrowUp from "mdi-material-ui/ArrowUp";

import themeConfig from "@/configs/dashboardTemplateConfig";

import { LayoutProps } from "src/@core/layouts/types";
import { useRouter } from "next/router";

import ScrollToTop from "src/@core/components/scroll-to-top";
import Footer from "./components/shared-components/footer";

import { AppBar } from "./AppBar";
import { Sidebar } from "./sidebar";

import DatePickerWrapper from "src/@core/styles/libs/react-datepicker";
import { useLocation } from "react-router-dom";
import MiniDrawer from "../components/MiniDrawer";
import ScrollableTabsButtonAuto from "../components/ScrollableTabsButtonAuto";
import { Button } from "@mui/material";
import useShowSideBar from "../components/store/useShowSideBar";
import LeftSidebar from "./components/LeftSidebar";
const BaseLayout = (props: LayoutProps) => {
    const { settings, children, scrollToTop } = props;

    const { contentWidth } = settings;
    const navWidth = themeConfig.navigationSize;

    const [navVisible, setNavVisible] = useState<boolean>(false);
    const showDefault = useShowSideBar((state) => state.showDefault);
    const setShowDefault = useShowSideBar((state) => state.setShowDefault);

    const toggleNavVisibility = () => setNavVisible(!navVisible);
    const router = useRouter();
    const isHomepage = router.pathname === "/";

    const hideSidebar = () => setShowDefault(!showDefault);

    const [leftSidebarOpen, setLeftSidebarOpen] = useState(false);

    const toggleLeftSidebar = () => {
      setLeftSidebarOpen(!leftSidebarOpen);
    };

    if (!isHomepage) {
        return (
            // Render layout without Sidebar on non-homepage routes
            <>
                <Box
                    sx={{
                        flexGrow: 1,
                        width:  "100%" ,
                        maxWidth:  "100%" ,
                        minWidth: 0,
                        display: "flex",
                        minHeight: "100vh",
                        flexDirection: "column",
                        transition: "width 0.25s ease-in-out",
                        "@media (max-width: 1200px)": {
                            width: "100%",
                            maxWidth: "100%",
                            marginLeft: 0
                        }
                    }}
                    className='layout-content-wrapper'
                >
                    <AppBar toggleNavVisibility={toggleNavVisibility} {...props} />

                    <Box
                        component='main'
                        sx={{
                            flexGrow: 1,
                            width: "100%",
                            p: 4,
                            transition: "padding .25s ease-in-out",
                            px: {
                                sm: 0,
                                xs: 4
                            },
                            ...(contentWidth === "boxed" && {
                                mx: "auto",
                                "@media (min-width:1440px)": { maxWidth: 1440 },
                                "@media (min-width:1200px)": { maxWidth: "100%" }
                            })
                        }}
                    >
                        {children}
                    </Box>

                    <Footer {...props} />

                    {/* Portal for React Datepicker */}
                    <DatePickerWrapper sx={{ zIndex: 11 }}>
                        <Box id='react-datepicker-portal'></Box>
                    </DatePickerWrapper>
                </Box>
                {scrollToTop ? (
                scrollToTop(props)
            ) : (
                <ScrollToTop className='mui-fixed'>
                    <Fab color='primary' size='small' aria-label='scroll back to top'>
                        <ArrowUp />
                    </Fab>
                </ScrollToTop>
            )}
            </>
        );
    }

    return (
        <>
            <Box sx={{ h: "100%", display: "flex" }}>
                <Box                     sx={{display: showDefault ? "none" :"flex"}}
                >
                <Sidebar
                    navWidth={navWidth}
                    navVisible={navVisible}
                    hideSidebar={hideSidebar}
                    setNavVisible={setNavVisible}
                    toggleNavVisibility={toggleNavVisibility}
                    {...props}
                />
                    </Box>
                    <LeftSidebar isOpen={leftSidebarOpen} onClose={() => setLeftSidebarOpen(false)} />
                <Box
                    sx={{
                        flexGrow: 1,
                        width: showDefault ? "100%" : "75%",
                        maxWidth: showDefault ? "100%" : "75%",
                        minWidth: 0,
                        display: "flex",
                        minHeight: "100vh",
                        flexDirection: "column",
                        marginLeft: "auto",
                        "@media (max-width: 1200px)": {
                            width: "100%",
                            maxWidth: "100%",
                            marginLeft: 0
                        }
                    }}
                    className='layout-content-wrapper'
                >
                    <AppBar toggleNavVisibility={toggleNavVisibility} {...props} />
                    <Button onClick={toggleLeftSidebar}>Toggle Left Sidebar</Button>
                    {/* <ScrollableTabsButtonAuto/> */}

                    <Box
                        component='main'
                        sx={{
                            flexGrow: 1,
                            width: "100%",
                            p: 4,
                            transition: "padding .25s ease-in-out",
                            px: {
                                sm: 0,
                                xs: 4
                            },
                            ...(contentWidth === "boxed" && {
                                mx: "auto",
                                "@media (min-width:1440px)": { maxWidth: 1440 },
                                "@media (min-width:1200px)": { maxWidth: "100%" }
                            })
                        }}
                    >
                        {children}
                    </Box>

                    <Footer {...props} />


                    {/* Portal for React Datepicker */}
                    <DatePickerWrapper sx={{ zIndex: 11 }}>
                        <Box id='react-datepicker-portal'></Box>
                    </DatePickerWrapper>
                </Box>
            </Box>

            {scrollToTop ? (
                scrollToTop(props)
            ) : (
                <ScrollToTop className='mui-fixed'>
                    <Fab color='primary' size='small' aria-label='scroll back to top'>
                        <ArrowUp />
                    </Fab>
                </ScrollToTop>
            )}
        </>
    );
};

export default BaseLayout;
