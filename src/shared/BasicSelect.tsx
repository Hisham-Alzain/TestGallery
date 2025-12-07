<<<<<<< HEAD
import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import { useYearFilters } from '../@core/hooks/useYearFiters';
import { useFilterStore } from '@/@core/components/store/useYearFilterStore';

export default function BasicSelect() {
  const { data: years_filter, isLoading } = useYearFilters();
  const setSelectedFilterId = useFilterStore((state) => state.setSelectedFilterId);

  const [age, setAge] = React.useState('');

  const handleChange = (event: SelectChangeEvent) => {
    if (years_filter && years_filter.data && years_filter.data.message) {
      const selectedId = years_filter.data.message.find((filter) => filter.name === event.target.value)?.id;
      setAge(event.target.value as string);
      if (selectedId) {
        setSelectedFilterId(selectedId);
      }
    }
  };

  return (
    <Box sx={{ minWidth: 120, height: "" }}>
      <FormControl sx={{ height: "" }} fullWidth>
        <InputLabel id="demo-simple-select-label">السنة</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={age}
          label="Age"
          onChange={handleChange}
        >
          {isLoading ? (
            <MenuItem disabled>Loading...</MenuItem>
          ) : (
            years_filter && years_filter.data && years_filter.data.message ? (
              years_filter.data.message.map((filter) => (
                <MenuItem key={filter.id} value={filter.name}>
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
=======
import * as React from "react";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { useYearFilters } from "../@core/hooks/useYearFiters";
import { useFilterStore } from "@/@core/components/store/useYearFilterStore";
import useDisableGradeFilter from "@/@core/components/store/useDisableGradeFilter";

export default function BasicSelect() {
    const { data: years_filter, isLoading } = useYearFilters();
    const setSelectedFilterId = useFilterStore((state) => state.setSelectedFilterId);

    const [age, setAge] = React.useState("");
    const setShowDefault = useDisableGradeFilter((state) => state.setShowDefault);

    const handleChange = (event: SelectChangeEvent) => {
        if (years_filter && years_filter.data && years_filter.data.message) {
            setShowDefault(false);

            const selectedId = years_filter.data.message.find((filter) => filter.name === event.target.value)?.id;
            setAge(event.target.value as string);
            if (selectedId) {
                setSelectedFilterId(selectedId);
            }
        }
    };

    return (
        <Box sx={{ minWidth: 120, height: "" }}>
            <FormControl sx={{ height: "" }} fullWidth>
                <InputLabel id='demo-simple-select-label'>السنة</InputLabel>
                <Select
                    labelId='demo-simple-select-label'
                    id='demo-simple-select'
                    value={age}
                    label='Age'
                    onChange={handleChange}
                >
                    {isLoading ? (
                        <MenuItem disabled>Loading...</MenuItem>
                    ) : years_filter && years_filter.data && years_filter.data.message ? (
                        years_filter.data.message.map((filter) => (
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
>>>>>>> eef96cc (gggfggfttcg)
}
