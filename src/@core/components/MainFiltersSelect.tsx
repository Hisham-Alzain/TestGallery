import * as React from 'react';
import Box from '@mui/material/Box';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import { useFilterStore } from '@/@core/components/store/useYearFilterStore';
import { useFilters } from '../hooks/useFilters';
import { useParentIDStore } from './store/useParentIDStore';
import { Button, MenuItem } from '@mui/material';

function MainFiltersSelect() {
  const selectedFilterId = useFilterStore((state) => state.selectedFilterId);
  const { data: mainFilter, isLoading, isError } = useFilters(selectedFilterId);
  const setSelectedFilterIds = useParentIDStore((state) => state.setSelectedFilterIds);

  const [selectedFilters, setSelectedFilters] = React.useState([]);
  const [selectedDescendants, setSelectedDescendants] = React.useState([]);
  const [mainFilterDisabled, setMainFilterDisabled] = React.useState(false);

  const handleChangeFilter = (selectedFilterName: string, filterToAdd) => {
    setSelectedFilters([...selectedFilters, selectedFilterName]);

    setSelectedFilterIds((prevIds: number[]) => [filterToAdd.id]);

    if (filterToAdd.descendants && filterToAdd.descendants.length > 0) {
      setSelectedDescendants(filterToAdd.descendants);
    } else {
      setSelectedDescendants([]);
    }

    setMainFilterDisabled(true); // Disable the main filter menu
  };

  const handleDeleteSelectedFilter = async (filterName) => {
    const removeFilter = (filter) => {
      setSelectedFilters((prev) => prev.filter((f) => f !== filter.name));
      setSelectedFilterIds((prevIds: number[]) => prevIds.filter((id) => id !== filter.id));

      if (filter.descendants && filter.descendants.length > 0) {
        filter.descendants.forEach((descendant) => removeFilter(descendant));
      }
    };

    const filterToRemove = mainFilter && mainFilter.data && mainFilter.data.message?.find((filter) => filter.name === filterName);
    if (filterToRemove) {
      removeFilter(filterToRemove);
    }

    setMainFilterDisabled(false); // Enable the main filter menu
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
<Button variant="contained" color='error' sx={{fontFamily:"bold"}}  onClick={handleDeleteAllFilters}>حذف الفلاتر المختارة</Button>

      {/* Add button to delete all filters */}
    </Box>
  );

}

export default MainFiltersSelect;
