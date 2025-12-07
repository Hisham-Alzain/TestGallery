import { ElementType } from "react";

import Link from "next/link";
import { useRouter } from "next/router";

import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import ListItem from "@mui/material/ListItem";
import ListItemButton, { ListItemButtonProps } from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";

import themeConfig from "@/configs/dashboardTemplateConfig";

import { Settings } from "src/@core/context/settingsContext";
import { NavLink } from "src/@core/layouts/types";

import { handleURLQueries } from "src/@core/layouts/utils";

interface SingleNavigationItemProps {
    item: NavLink;
    settings: Settings;
    navVisible?: boolean;
    toggleNavVisibility: () => void;
}

const MenuNavLink = styled(ListItemButton)<
    ListItemButtonProps & { component?: ElementType; target?: "_blank" | undefined }
>(({ theme }) => ({
    width: "100%",
    borderTopRightRadius: 100,
    borderBottomRightRadius: 100,
    color: theme.palette.text.primary,
    padding: theme.spacing(2.25, 3.5),
    transition: "opacity .25s ease-in-out",
    "&.active .MuiTypography-root": {
        fontWeight: 700,
        color: theme.palette.primary.main
    }
}));

const SingleNavigationItem = ({ item, navVisible, toggleNavVisibility }: SingleNavigationItemProps) => {
    const router = useRouter();

    const isNavLinkActive = router.pathname === item.path;

    return (
        <ListItem
            disablePadding
            className='nav-link'
            disabled={item.disabled || false}
            sx={{ mt: 1.5, px: "0 !important" }}
        >
            <Link passHref legacyBehavior href={item.path === undefined ? "/" : `${item.path}`}>
                <MenuNavLink
                    component={"a"}
                    className={isNavLinkActive ? "active" : ""}
                    {...(item.openInNewTab ? { target: "_blank" } : null)}
                    onClick={(e) => {
                        if (item.path === undefined) {
                            e.preventDefault();
                            e.stopPropagation();
                        }
                        if (navVisible) {
                            toggleNavVisibility();
                        }
                    }}
                    sx={{
                        pl: 5,
                        ...(item?.disabled ? { pointerEvents: "none" } : { cursor: "pointer" })
                    }}
                >
                    <ListItemIcon
                        sx={{
                            mr: 2.5,
                            color: "text.primary",
                            transition: "margin .25s ease-in-out"
                        }}
                    >
                        {item.icon}
                    </ListItemIcon>

                    <Box
                        sx={{
                            width: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            transition: "opacity .25s ease-in-out",
                            ...(themeConfig.menuTextTruncate && { overflow: "hidden" })
                        }}
                    >
                        <Typography {...(themeConfig.menuTextTruncate && { noWrap: true })} sx={{ fontSize: 13 }}>
                            {item.title}
                        </Typography>
                        {item.badgeContent ? (
                            <Chip
                                label={item.badgeContent}
                                color={item.badgeColor || "primary"}
                                sx={{
                                    height: 20,
                                    fontWeight: 500,
                                    marginLeft: 1.25,
                                    "& .MuiChip-label": { px: 1.5, textTransform: "capitalize" }
                                }}
                            />
                        ) : null}
                    </Box>
                </MenuNavLink>
            </Link>
        </ListItem>
    );
};

export default SingleNavigationItem;
