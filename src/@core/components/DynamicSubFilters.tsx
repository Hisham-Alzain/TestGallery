import React, { useCallback, memo } from 'react';
import { useSubFilter } from '../hooks/useSubFilter';
import { useFilterStore } from './store/useYearFilterStore';
import { useParentIDStore } from './store/useParentIDStore';
import FilterButtons from '@/shared/FilterButtons';

interface DynamicSubFiltersProps {
    selectedFilterIds: number[];
    selectedFilterId: number;
}

const DynamicSubFilters: React.FC<DynamicSubFiltersProps> = memo(({selectedFilterIds, selectedFilterId}) => {


    const { data: sub_filters, isLoading: subFiltersLoading } = useSubFilter(selectedFilterIds ,selectedFilterId);

    const renderSubFilters = useCallback(() => {
        if (sub_filters) {
            return sub_filters.data.map((parentId, index) => (
                <div key={index}>
                    <FilterButtons id={parentId.id} label={parentId.name} />
                </div>
            ));
        } else {
            return null;
        }
    }, []);

    return (
        <>
            {subFiltersLoading ? (
                <p>Loading...</p>
            ) : (
                renderSubFilters()
            )}
        </>
    );
});

export default DynamicSubFilters;
