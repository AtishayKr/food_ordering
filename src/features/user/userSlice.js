import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: {
    user: {
      accessToken: null,
      displayName: null,
      photoURL: null,
      email: null,
    },
  },
  reducers: {
    setUser: (state, action) => {
      state.user = {
        accessToken: action.payload.accessToken,
        displayName: action.payload.displayName,
        photoURL: action.payload.photoURL,
        email: action.payload.email,
      };
    },
    clearUser: (state) => {
      state.user = {
        accessToken: null,
        displayName: null,
        photoURL: null,
        email: null,
      };
    }
  },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
