import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const createList = createAsyncThunk('lists/create', async ({ boardId, title }) => {
    const { data } = await api.post(`/boards/${boardId}/lists`, { title, board: boardId });
    return data;
});

export const deleteList = createAsyncThunk('lists/delete', async (listId) => {
    await api.delete(`/lists/${listId}`);
    return listId;
});

export const updateList = createAsyncThunk('lists/update', async ({ id, title }) => {
    const { data } = await api.put(`/lists/${id}`, { title });
    return data;
});

const listSlice = createSlice({
    name: 'lists',
    initialState: {},
    reducers: {
        listCreated: () => { /* handled by board fetch */ },
        listDeleted: () => { /* handled by board fetch */ },
    },
});

export default listSlice.reducer;