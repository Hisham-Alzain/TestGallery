import * as React from 'react';
import Box from '@mui/material/Box';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import { useFilterStore } from '@/@core/components/store/useYearFilterStore';
import { useFilters } from '../hooks/useFilters';
import { MenuItem, Button } from '@mui/material'; // Import Button component
import { useParentId } from './store/useParentId';

function AddFilters() {
  const selectedFilterId = useFilterStore((state) => state.selectedFilterId);
  const { data: mainFilter, isLoading, isError } = useFilters(selectedFilterId);
  const setSelectedFilterIds = useParentId((state) => state.setSelectedFilterIds);

  const [selectedFilters, setSelectedFilters] = React.useState([]);
  const [selectedDescendants, setSelectedDescendants] = React.useState([]);
  const [mainFilterDisabled, setMainFilterDisabled] = React.useState(false);

  const handleChangeFilter = (selectedFilterName: string, filterToAdd) => {
    setSelectedFilters([...selectedFilters, selectedFilterName]);

    setSelectedFilterIds(filterToAdd.id);

    if (filterToAdd.descendants && filterToAdd.descendants.length > 0) {
      setSelectedDescendants(filterToAdd.descendants);
    } else {
      setSelectedDescendants([]);
    }

    setMainFilterDisabled(true);
  };

  const handleDeleteSelectedFilter = async (filterName) => {
    // Find the index of the filter to remove
    const indexToRemove = selectedFilters.findIndex((filter) => filter === filterName);

    // If the filter is found, remove it from the selectedFilters array
    if (indexToRemove !== -1) {
      setSelectedFilters((prev) => {
        const updatedFilters = [...prev];
        updatedFilters.splice(indexToRemove, 1);
        return updatedFilters;
      });

      // Remove the corresponding id from selectedFilterIds
      setSelectedFilterIds((prevIds: number[]) => prevIds.filter((id) => id !== mainFilter.data.message[indexToRemove].id));

      // Update selectedDescendants if needed
      if (mainFilter && mainFilter.data && mainFilter.data.message[indexToRemove]?.descendants && mainFilter.data.message[indexToRemove].descendants.length > 0) {
        setSelectedDescendants([]);
      }
    }

    if (selectedFilters.length === 1) {
      setMainFilterDisabled(false);
    }

    if (selectedFilters.length === 0) {
      setMainFilterDisabled(false);
      setSelectedDescendants([]);
    }
  };



  const handleDeleteAllFilters = () => {
    setSelectedFilters([]);
    setSelectedFilterIds([]);
    setSelectedDescendants([]);
    setMainFilterDisabled(false);
  };

  const renderDescendants = (descendants) => {
    return (
      <FormControl fullWidth>
        <Select onChange={(event) => handleChangeFilter(event.target.value, descendants.find(descendant => descendant.name === event.target.value))}>
          {descendants.map((descendant) => (
            <MenuItem key={descendant.id} value={descendant.name}>
              {descendant.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    );
  };

  return (
    <Box sx={{ display: 'flex' , justifyContent: 'start' ,alignItems:"center" ,flexWrap:"wrap" , gap:"0.5rem" }}>
      <Breadcrumbs aria-label="breadcrumb">
        <div color="inherit">
          الفلاتر الرئيسية
        </div>
        {selectedFilters.map((filter, index) => (
          <div key={index} color="inherit" onClick={() => handleDeleteSelectedFilter(filter)}>
            {filter}
          </div>
        ))}

      </Breadcrumbs>
      <div>
      {selectedFilters.length === 0 && (
  <>
    {isLoading ? (
      <MenuItem disabled>Loading...</MenuItem>
    ) : (
      mainFilter && mainFilter.data && mainFilter.data.message ? (
        <Select disabled={mainFilterDisabled} onChange={(event) => handleChangeFilter(event.target.value, mainFilter.data.message.find(filter => filter.name === event.target.value))}>
          {mainFilter.data.message.map((filter) => (
            <MenuItem key={filter.id} value={filter.name}>
              {filter.name}
            </MenuItem>
          ))}
        </Select>
      ) : (
        <MenuItem disabled>No data available</MenuItem>
      )
    )}
  </>
)}

      </div>
<div style={{display:"felx" ,justifyContent:"center" , alignItems:"start"}}>
{selectedDescendants.length > 0 && renderDescendants(selectedDescendants)}
</div>
<Button variant="contained" color='error'  onClick={handleDeleteAllFilters}>Delete All Filters</Button>

      {/* Add button to delete all filters */}
    </Box>
  );

}

export default AddFilters;
