import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const createTask = createAsyncThunk('tasks/create', async ({ listId, board, title, description, priority }) => {
  const { data } = await api.post(`/lists/${listId}/tasks`, { title, description, priority, board });
  return data;
});

export const updateTask = createAsyncThunk('tasks/update', async ({ id, ...rest }) => {
  const { data } = await api.put(`/tasks/${id}`, rest);
  return data;
});

export const deleteTask = createAsyncThunk('tasks/delete', async (id) => {
  await api.delete(`/tasks/${id}`);
  return id;
});

export const moveTask = createAsyncThunk('tasks/move', async ({ id, listId, position }) => {
  const { data } = await api.put(`/tasks/${id}/move`, { listId, position });
  return data;
});

const taskSlice = createSlice({
  name: 'tasks',
  initialState: {},
  reducers: {},
});

export default taskSlice.reducer;