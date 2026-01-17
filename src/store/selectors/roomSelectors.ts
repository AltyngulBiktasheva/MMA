import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../rootReducer.ts';

// Базовые селекторы
export const selectRoomsState = (state: RootState) => state.rooms.roomsList;
export const selectCurrentRoom = (state: RootState) => state.rooms.currentRoom;
export const selectRoomsFilters = (state: RootState) => state.rooms.filters;

// Мемоизированные селекторы
export const selectRooms = createSelector(
    [selectRoomsState],
    (roomsState) => roomsState.data || []
);

export const selectRoomsLoading = createSelector(
    [selectRoomsState],
    (roomsState) => roomsState.loading
);

export const selectRoomsError = createSelector(
    [selectRoomsState],
    (roomsState) => roomsState.error
);

export const selectRoomsPagination = createSelector(
    [selectRoomsState],
    (roomsState) => roomsState.pagination
);

export const selectCurrentRoomData = createSelector(
    [selectCurrentRoom],
    (currentRoom) => currentRoom.data
);

export const selectCurrentRoomLoading = createSelector(
    [selectCurrentRoom],
    (currentRoom) => currentRoom.loading
);

export const selectCurrentRoomError = createSelector(
    [selectCurrentRoom],
    (currentRoom) => currentRoom.error
);

// Селекторы с фильтрацией
export const selectFilteredRooms = createSelector(
    [selectRooms, selectRoomsFilters],
    (rooms, filters) => {
        if (!filters) return rooms;

        // Применяем фильтры
        return rooms.filter((room) => {
            // Пример фильтрации по имени
            if (filters.name?.value && !room.name.toLowerCase().includes(filters.name.value.toLowerCase())) {
                return false;
            }

            // Другие фильтры сюда
            return true;
        });
    }
);

// Селекторы для UI
export const selectRoomsTableData = createSelector(
    [selectFilteredRooms],
    (rooms) => rooms.map((room, index) => ({
        id: room.id,
        index: index + 1,
        name: room.name,
        description: room.description,
        type: room.parameters.type,
        operatorDepartment: room.operatorDepartment?.name,
        owner: room.owner,
        status: room.fixInfo.status,
    }))
);