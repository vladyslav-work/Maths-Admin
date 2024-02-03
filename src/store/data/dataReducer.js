import { createSlice } from '@reduxjs/toolkit';
import { fetchUsers, fetchProfiles, fetchPayments, fetchContacts } from './dataAsyncThunks';

const initialState = {
  users: [],
  profiles: [],
  payments: [],
  contacts: []
}

const mainSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {
    setUsers: (state, action) => {
      state.users = action.payload
    },
    setPayments: (state, action) => {
      state.payments = action.payload
    },
    setContacts: (state, action) => {
      state.contacts = action.payload
    },
    setProfiles: (state, action) => {
      state.profiles = action.payload
    }
  },
  extraReducers: builder =>
    builder.addCase(fetchUsers.fulfilled, (state, action) => {
      state.users = action.payload
    }).addCase(fetchProfiles.fulfilled, (state, action) => {
      state.profiles = action.payload
    }).addCase(fetchPayments.fulfilled, (state, action) => {
      state.payments = action.payload
    }).addCase(fetchContacts.fulfilled, (state, action) => {
      state.contacts = action.payload
    })
});

export const { setUsers, setContacts, setPayments, setProfiles } = mainSlice.actions;

export default mainSlice.reducer;