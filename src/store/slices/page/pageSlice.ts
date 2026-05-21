import { createSlice, type PayloadAction } from '@reduxjs/toolkit';// предполагаем, что интерфейс Vacancy лежит в types.ts
import type { Vacancy } from '../../../pages/types/types';
import { vacanciesActions } from '../vacancies/vacanciesSlice';

// Начальное состояние
interface PaginationState {
    activePageNumber: number,
    activePageList: Vacancy[],
    total: number,
    limit: number
}

const initialState: PaginationState = {
    activePageNumber: 1,
    total: 0,
    activePageList: [],
    limit: 4
};

// Создание slice
const pageSlice = createSlice({
  name: 'page',
  initialState,
  reducers: {
    setTotalPages: (state, action: PayloadAction<number>) => {
        state.total = action.payload
    },
    setPage: (state, action: PayloadAction<number>) => {
        state.activePageNumber = action.payload
    },
    setActivePageList: (state, action: PayloadAction<{filtered: Vacancy[], page: number}>) => {
        state.activePageList = action.payload.filtered.slice((action.payload.page - 1) * state.limit, action.payload.page * state.limit)
    }
  },
  extraReducers: (builder) => {
    builder.addCase(vacanciesActions.filterVacancies, (state) => {
      state.activePageNumber = 1;
    });
  },
});

export const pageActions = pageSlice.actions;
export default pageSlice.reducer;