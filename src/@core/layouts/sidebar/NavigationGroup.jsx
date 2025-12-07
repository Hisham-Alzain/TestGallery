import { TreeView, TreeItem } from "@mui/lab";
import { Box, Checkbox, FormControlLabel, Skeleton } from "@mui/material";
import { useState, useMemo } from "react";
import { useFilters } from "../../hooks/useFilters";
import { useFilterStore } from "../../../@core/components/store/useYearFilterStore";
import { useParentIDStore } from "@/@core/components/store/useParentIDStore";
import { shallow } from "zustand/shallow";
import useDownload from "@/@core/components/store/useDownload";

export const NavigationGroup = ({ item }) => {
    const selectedFilterId = useFilterStore((state) => state.selectedFilterId);
    const selectedFilterIds = useParentIDStore((state) => state.selectedFilterIds, shallow);
    const setSelectedFilterIds = useParentIDStore((state) => state.setSelectedFilterIds);
    const { data: filters, isLoading, isError } = useFilters(selectedFilterId);

    const setShowDefaultDownload = useDownload((state) => state.setShowDefault);

    const [checked, setChecked] = useState([]);

    const handleShowDownload = () => {
        setShowDefaultDownload(true);
    };

    const handleToggle = (id) => {
        setChecked((prev) => {
            const currentIndex = prev.indexOf(id);
            const newChecked = [...prev];
            if (currentIndex === -1) {
                newChecked.push(id);
            } else {
                newChecked.splice(currentIndex, 1);
            }
            return newChecked;
        });
        setSelectedFilterIds((prevIds) => {
            const isChecked = prevIds.includes(id);
            return isChecked ? prevIds.filter((filterId) => filterId !== id) : [...prevIds, id];
        });
    };

    const renderTree = (nodes) => (
        <TreeItem
            key={nodes.id}
            onClick={handleShowDownload}
            nodeId={nodes.id.toString()}
            label={
                <div style={{ display: "flex", alignItems: "center"  }}>
                <div style={{ borderBottom: "1px solid #ccc", flexGrow: 1  }}>
                <FormControlLabel
                    control={
                        <Checkbox

                            checked={checked.indexOf(nodes.id) !== -1}
                            onChange={() => handleToggle(nodes.id)}
                            onClick={(event) => event.stopPropagation()}
                        />
                    }
                    label={nodes.name}
                />
                    </div>
                    </div>
            }
        >
            {Array.isArray(nodes.descendants)
                ? nodes.descendants.map((node) => renderTree(node))
                : null}
        </TreeItem>
    );

    const generationZeroFilters = useMemo(() => {
        if (filters && filters.data && filters.data.message) {
            return filters.data.message.filter((filter) => filter.generation === 0);
        }
        return [];
    }, [filters]);

    return (
        <div>
            {isLoading ? (
                <>
                   <Box sx={{ width: 300 , paddingLeft:"1rem"  , "@media (max-width: 1200px)": {
                            width: 320,
                            marginRight:"3rem"
                        } }}>
                   <p style={{ color: "red" }}>الرجاء اختيار فلتر السنة</p>

                <Skeleton sx={{height:"5vh"}} />
                <Skeleton sx={{height:"5vh"}} animation="wave" />
                <Skeleton sx={{height:"5vh"}} animation={false} />

                </Box>

                </>


            ) : generationZeroFilters.length > 0 ? (
                <TreeView
                    defaultCollapseIcon={<span>-</span>}
                    defaultExpandIcon={<span>+</span>}
                    sx={{ flexGrow: 1, maxWidth: 400, overflowY: 'auto' }}
                >
                    {generationZeroFilters.map((filter) => renderTree(filter))}
                </TreeView>
            ) : (
                <div>No data available</div>
            )}
        </div>
    );
};
