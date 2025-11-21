import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  name: '',
  role: 'customer',
};

const userAuthSlice = createSlice({
  name: 'userAuth',
  initialState,
  reducers: {
    setName: (state, action) => {
      state.name = action.payload;
    },
    setRole: (state, action) => {
      state.role = action.payload;
    },
  },
});

export const { setName, setRole } = userAuthSlice.actions;

export default userAuthSlice.reducer;