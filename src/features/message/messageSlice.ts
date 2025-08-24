import {createSlice} from '@reduxjs/toolkit';
import {fetchWeather} from "../api/weatherActions.ts";

const messageSlice = createSlice({
    name: 'message',
    initialState: 'Enter city name',
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchWeather.pending, () => 'Pending...')
            .addCase(fetchWeather.rejected, () => 'Enter correct city name')
            .addCase(fetchWeather.fulfilled, () => '');
    }
})

//export const {setMessage} = messageSlice.actions;
export default messageSlice.reducer;