import * as React from "react";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { useFilterStore } from "@/@core/components/store/useYearFilterStore";
import { useSubFilter } from "../hooks/useSubFilter";
import { useParentIDStore } from "./store/useParentIDStore";

function SubFiltersSelect() {
    const selectedFilterId = useFilterStore((state) => state.selectedFilterId);

    const setSelectedFilterIds = useParentIDStore((state) => state.setSelectedFilterIds);
    const selectedFilterIds = useParentIDStore((state) => state.selectedFilterIds);

    const { data: sub_filters, isLoading: subFiltersLoading } = useSubFilter(selectedFilterIds, selectedFilterId);
    const [age, setAge] = React.useState('');

    const handleChange = (event: SelectChangeEvent) => {
        if (sub_filters && sub_filters.data ) {
            const selectedFilter = sub_filters.data.find((filter) => filter.name === event.target.value);
            if (selectedFilter) {
                setAge(selectedFilter.name);

                // Update selected filter ids in the store
                setSelectedFilterIds((prevIds: number[]) => [selectedFilter.id]);
            }
        }
    };
    console.log(selectedFilterIds)

    return (
        <Box sx={{ minWidth: 120, height: "" }}>
            <FormControl sx={{ height: "" }} fullWidth>
                <InputLabel id='demo-simple-select-label'>الفلرئيسية</InputLabel>
                <Select
                    labelId='demo-simple-select-label'
                    id='demo-simple-select'
                    value={age}
                    label='Age'
                    onChange={handleChange}
                >
                    {subFiltersLoading ? (
                        <MenuItem disabled>Loading...</MenuItem>
                    ) : sub_filters && sub_filters.data ? (
                        sub_filters.data.map((filter) => (
                            <MenuItem key={filter.id} value={filter.name}>
                                {filter.name}
                            </MenuItem>
                        ))
                    ) : (
                        <MenuItem disabled>No data available</MenuItem>
                    )}
                </Select>
            </FormControl>
        </Box>
    );
}
export default SubFiltersSelect;
