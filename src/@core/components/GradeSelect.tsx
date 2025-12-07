import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import Chip from '@mui/material/Chip';
import { useGradeFilters } from '../hooks/useGradeFilters';
import { useFilterStore } from '@/@core/components/store/useYearFilterStore';
import { useGradeStore } from '../../@core/components/store/useGradeStore'; // Import useGradeStore from zustand store

export default function GradeSelect() {
  const selectedFilterId = useFilterStore((state) => state.selectedFilterId);
  const setSelectedGradeTagsIds = useGradeStore((state) => state.setSelectedGradeTags);

  const { data: grades_filter, isLoading } = useGradeFilters(selectedFilterId);

  const [selectedItems, setSelectedItems] = React.useState<number[]>([]);

  const handleSelectChange = (event: SelectChangeEvent<number[]>) => {
    const itemValue = event.target.value as number[];
    // Check if the selected items exist in the grades_filter.data.message array
    const filteredItems = itemValue.filter((item) => grades_filter?.data.message?.find((filter) => filter.id === item));
    setSelectedItems(filteredItems);
    setSelectedGradeTagsIds(filteredItems); // Save selected tag ids to useGradeStore
  };

  const handleDelete = (itemToDelete: string | number) => {
    const updatedItems = selectedItems.filter((item) => item !== itemToDelete);
    setSelectedItems(updatedItems);
    setSelectedGradeTagsIds(updatedItems); // Save updated selected tag ids to useGradeStore


  };

  return (
    <Box sx={{ minWidth: 120, height: "" }}>
      <FormControl sx={{ height: "" }} variant='standard' fullWidth>
        <InputLabel id="demo-simple-select-label">الصف</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={selectedItems}
          onChange={handleSelectChange}
          label="Age"
          multiple
          renderValue={(selected) => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {selected.map((value) => (
                <Chip key={grades_filter?.data.message?.find((filter) => filter.id === value)?.name} label={grades_filter?.data.message?.find((filter) => filter.id === value)?.name} onDelete={() => handleDelete(value)} />
              ))}
            </Box>
          )}
        >
          {isLoading ? (
            <MenuItem disabled>Loading...</MenuItem>
          ) : (
            grades_filter && grades_filter.data && grades_filter.data.message ? (
              grades_filter.data.message.map((filter) => (
                <MenuItem key={filter.id} value={filter.id}>
                  {filter.name}
                </MenuItem>
              ))
            ) : (
              <MenuItem disabled>No data available</MenuItem>
            )
          )}
        </Select>
      </FormControl>
    </Box>
  );
}

