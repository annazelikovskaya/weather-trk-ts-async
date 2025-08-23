import {createSlice} from '@reduxjs/toolkit';

const messageSlice = createSlice({
    name: 'message',
    initialState: 'Enter cuty name',
    reducers: {
        setMessage: (_state, action) => action.payload,
    }
})

export const {setMessage} = messageSlice.actions;
export default messageSlice.reducer;