import { NavigationGroup } from "./NavigationGroup";
import SectionTitle from "./SectionTitle";
import SingleNavigationItem from "./SingleNavigationItem";

export const resolveNavItemComponent = (item) => {
    if (item.sectionTitle) return SectionTitle;
    else if (item.links) return NavigationGroup;

    return SingleNavigationItem;
};

const NavigationItemsList = (props) => {
    const { verticalNavItems } = props;

    const RenderMenuItems = verticalNavItems?.map((item, index) => {
        const TagName = resolveNavItemComponent(item);

        return <TagName {...props} key={index} item={item} />;
    });

    return <>{RenderMenuItems}</>;
};

export default NavigationItemsList;
