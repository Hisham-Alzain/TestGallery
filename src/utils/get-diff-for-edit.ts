type OldItems = {
    id: string | number;
}[];

type ItemsAfterEdit = {
    id?: string | number;
}[];

export const getDiffForEdit = (itemsAfterEdit: ItemsAfterEdit = [], oldItems: OldItems = []) => {
    const newItems: any[] = [];
    const editedItems: any[] = [];
    const deletedIds: any[] = [];

    // Grab new and edited items
    for (const item of itemsAfterEdit) {
        if (!item.id) newItems.push(item);
        else editedItems.push(item);
    }

    // Grab deleted items
    for (const oldItem of oldItems) {
        if (!itemsAfterEdit.find((item) => oldItem.id == item.id)) deletedIds.push(oldItem.id);
    }

    return {
        newItems,
        editedItems,
        deletedIds
    };
};
