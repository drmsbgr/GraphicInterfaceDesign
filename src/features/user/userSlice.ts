// src/features/user/userSlice.ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

// localStorage'dan başlangıç verisini al
const savedName = localStorage.getItem('userName');


interface UserState {
  name: string;
}

const initialState: UserState = {
  name: savedName || '',
};


const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setName(state, action: PayloadAction<string>) {
      state.name = action.payload;
      localStorage.setItem('userName', action.payload); // Kaydet
    },
    
  },
  
});

export const { setName } = userSlice.actions;
export default userSlice.reducer;
