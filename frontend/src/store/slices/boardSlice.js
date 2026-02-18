import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const fetchBoards = createAsyncThunk('boards/fetchAll', async () => {
  const { data } = await api.get('/boards');
  return data;
});

export const createBoard = createAsyncThunk('boards/create', async (payload) => {
  const { data } = await api.post('/boards', payload);
  return data;
});

export const fetchBoard = createAsyncThunk('boards/fetchOne', async (id) => {
  const { data } = await api.get(`/boards/${id}`);
  return data;
});

export const deleteBoard = createAsyncThunk('boards/delete', async (id) => {
  await api.delete(`/boards/${id}`);
  return id;
});

const boardSlice = createSlice({
  name: 'boards',
  initialState: { boards: [], currentBoard: null, loading: false, error: null },
  reducers: {
    updateBoardRealtime: (state, { payload }) => {
      if (state.currentBoard?._id === payload._id) state.currentBoard = { ...state.currentBoard, ...payload };
    },
  },
  extraReducers: (b) => {
    b.addCase(fetchBoards.fulfilled, (s, a) => { s.boards = a.payload; s.loading = false; })
     .addCase(fetchBoards.pending, (s) => { s.loading = true; })
     .addCase(createBoard.fulfilled, (s, a) => { s.boards.unshift(a.payload); })
     .addCase(fetchBoard.pending, (s) => { s.loading = true; })
     .addCase(fetchBoard.fulfilled, (s, a) => { s.currentBoard = a.payload; s.loading = false; })
     .addCase(deleteBoard.fulfilled, (s, a) => { s.boards = s.boards.filter(b => b._id !== a.payload); });
  },
});

export const { updateBoardRealtime } = boardSlice.actions;
export default boardSlice.reducer;