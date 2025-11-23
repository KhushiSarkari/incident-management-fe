import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    user: {},
    token: ""
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {

    setToken: (state, action) => {
      state.token = action.payload
    },
    setUser: (state, action) => {
      state.user = action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { setToken, setUser } = userSlice.actions

export default userSlice.reducer