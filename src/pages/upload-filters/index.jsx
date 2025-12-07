import AddFilters from '@/@core/components/AddFilters'
import ButtonsCrud from '@/@core/components/ButtonsCrud'
import MainFiltersSelect from '@/@core/components/MainFiltersSelect'
import { useParentId } from '@/@core/components/store/useParentId'
import { useParentIDStore } from '@/@core/components/store/useParentIDStore'
import { useFilterStore } from '@/@core/components/store/useYearFilterStore'
import BasicSelect from '@/shared/BasicSelect'
import { Button, Snackbar, TextField } from '@mui/material'
import { useMutation } from '@tanstack/react-query'
import React, { useState } from 'react'

const Index = () => {
    const [customFileName, setCustomFileName] = useState('');
    const selectedFilterId = useFilterStore((state) => state.selectedFilterId);
    const selectedFilterIds = useParentId((state) => state.selectedFilterIds);
    const [showSnackbar, setShowSnackbar] = useState(false);

    const createFilter = async (data) => {
        const response = await fetch('http://127.0.0.1:8000/api/admin/create/filter', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error('Failed to create filter');
        }

        return await response.json();
    };

    const { mutate, isLoading } = useMutation(createFilter);
    const handleCreateFilter = async () => {
        const data = {
            name: customFileName,
            parent_id: selectedFilterIds,
            years_filter_id: selectedFilterId
        };

        try {
            await mutate(data, {
                onSuccess: () => setShowSnackbar(true)
            });
        } catch (error) {
            console.error('Failed to create filter:', error);
        }
    };

    const handleChange = (event) => {
        setCustomFileName(event.target.value);
    };

    return (
        <div style={{ display: "flex" ,border:"1px solid gray", padding:"15px", width:"max", flexDirection: "column", gap: "1rem" }}>
            <div style={{ display: "flex",flexDirection:"column", justifyContent: "start", gap: "1rem" }}>
                <BasicSelect />
                <AddFilters />
            </div>
            <TextField
                label="Custom File Name"
                sx={{ width: 260 }}
                value={customFileName}
                onChange={handleChange}
            />
  <Button 
    variant='contained' 
    sx={{
      display: "flex",
      width: "100%", // Set default width to 100%
      mx: "auto",
      '@media (min-width: 600px)': {
        width: "30%", // Set width to 30% for screens wider than 600px
      }
    }} 
    onClick={handleCreateFilter}
  >
    Create Filter
  </Button>
  <ButtonsCrud/>
            <Snackbar
                open={showSnackbar}
                autoHideDuration={6000}
                onClose={() => setShowSnackbar(false)}
                message="تمت اضافة فلتر بنجاح"
                // You can add additional styling for the Snackbar
            />
        </div>
    );
}

export default Index;
