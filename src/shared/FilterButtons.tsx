    import React from "react";
    import CustomButton from "./CustomButton";
    import CustomizedRadios from "./CustomizeRadios";
    import { shallow } from "zustand/shallow";
    import { useParentIDStore, MainFiltersSlice } from "@/@core/components/store/useParentIDStore";

    type ButtonWithCheckboxProps = {
        id: number;
        label: string;
        parentid: number | null;
    };

    const FilterButtons: React.FC<ButtonWithCheckboxProps> = React.memo(({ id, label , parentid }: ButtonWithCheckboxProps) => {
        const isChecked = useParentIDStore((state) => state.checkedFilters[id] || false);
        const setCheckedFilters = useParentIDStore((state) => state.setCheckedFilters);
        const setSelectedFilterIds = useParentIDStore((state) => state.setSelectedFilterIds);
        const selectedFilterIds = useParentIDStore((state) => state.selectedFilterIds);

        // const setCheckedSubFilters = useParentIDStore((state) => state.setCheckedSubFilters);
        // const setSelectedSubFilterIds = useParentIDStore((state) => state.setSelectedSubFilterIds);

        const handleButtonClick = () => {
                setCheckedFilters(id , !isChecked);
                setSelectedFilterIds((prevIds: number[]) => {
                    // Store the selected filter ID
                    return isChecked ? prevIds.filter((filterId) => filterId !== id ) : [...prevIds,id];
                });
    // Handle filtering based on both main and sub-filter selection
        };
        return (
            <CustomButton
                variant='outlined'
                onClick={handleButtonClick}
                sx={{
                    borderRadius: "10rem",
                    height: "5vh",
                    fontSize: "13px",
                    fontWeight: 200,
                    display: "flex",
                    justifyContent: "start",
                    alignItems: "center",
                }}
                color='secondary'
            >
                <CustomizedRadios isChecked={isChecked} />
                <p>{label}</p>
            </CustomButton>
        );
    });

    export default FilterButtons;
