import { Settings } from "src/@core/context/settingsContext";
import { NavGroup, NavLink, NavSectionTitle, VerticalNavItemsType } from "src/@core/layouts/types";

import { NavigationGroup } from "./NavigationGroup";
import SectionTitle from "./SectionTitle";
import SingleNavigationItem from "./SingleNavigationItem";

interface Props {
    settings: Settings;
    navVisible?: boolean;
    groupActive: string[];
    currentActiveGroup: string[];
    verticalNavItems?: VerticalNavItemsType;
    saveSettings: (values: Settings) => void;
    setGroupActive: (value: string[]) => void;
    setCurrentActiveGroup: (item: string[]) => void;
}

export const resolveNavItemComponent = (item: NavLink | NavGroup | NavSectionTitle) => {
    if ((item as NavSectionTitle).sectionTitle) return SectionTitle;
    else if ((item as NavGroup).links) return NavigationGroup;

    return SingleNavigationItem;
};

const NavigationItemsList = (props: Props) => {
    const { verticalNavItems } = props;

    const RenderMenuItems = verticalNavItems?.map((item: NavLink | NavGroup | NavSectionTitle, index: number) => {
        const TagName: any = resolveNavItemComponent(item);

        return <TagName {...props} key={index} item={item} />;
    });

    return <>{RenderMenuItems}</>;
};

export default NavigationItemsList;
