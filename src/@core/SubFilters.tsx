import React from "react";
import { Skeleton } from "@mui/material";
import FilterButtons from "@/shared/FilterButtons";
import { Filter, useSubFilter } from "./hooks/useSubFilter";
import { useFilterStore } from "./components/store/useYearFilterStore";
import { useParentIDStore } from "./components/store/useParentIDStore";
import { shallow } from "zustand/shallow";



const SubFilters: React.FC = () => {
    const selectedFilterId = useFilterStore((state) => state.selectedFilterId);
    const selectedFilterIds = useParentIDStore((state) => state.selectedFilterIds ,shallow);

    const { data: subFiltersData, isLoading: subFiltersLoading } = useSubFilter(selectedFilterIds, selectedFilterId);

    return (
        <div>
            {/* Render sub filters based on the data and loading state */}
            {subFiltersLoading ? (
                <div>
     <div         style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "1rem" }}
                    >
                          <div
        style={{ display: "flex", justifyContent: "start", alignItems: "center", gap: "4px" }}
    >
        <Skeleton variant='circular' width={20} height={20} />
        <Skeleton variant='text' width={100} height={40} sx={{ fontSize: "1rem" }} />
    </div>
        <div
        style={{ display: "flex", justifyContent: "start", alignItems: "center", gap: "4px" }}
    >
        <Skeleton variant='circular' width={20} height={20} />
        <Skeleton variant='text' width={100} height={40} sx={{ fontSize: "1rem" }} />
    </div>
                        </div>                </div>
            ) : (
                <div style={{display:"flex" ,justifyContent:"start", gap:"0.5rem", flexWrap:"wrap",alignItems:"center"}}>
                    {/* Render the actual sub filters based on the data */}
                    {subFiltersData && subFiltersData.data ? subFiltersData.data.map((filter) => (
                        <div key={filter.id}>
                            <FilterButtons id={filter.id}  parentid={filter.parent_id} label={filter.name} />
                        </div>
                    )) : <div>No data available</div>}
                </div>
            )}
        </div>
    );
};

export default SubFilters;
