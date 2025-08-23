import {api_key, base_url} from "../../utils/constants.ts";
import {setMessage} from "../message/messageSlice.ts";
import {createAsyncThunk} from "@reduxjs/toolkit";


export const fetchWeather = createAsyncThunk (
    'weather/fetchWeather',
    async (city: string, {dispatch: AppDispatch}) => {
        const response = await fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`);
        const data = await response.json();
        if (data.cod === "404")
            AppDispatch(setMessage('Enter correct city name'));
        else
            AppDispatch(setMessage(''))

        return {
            country: data.sys.country,
            city: data.name,
            temp: data.main.temp,
            pressure: data.main.pressure,
            sunset: (new Date(data.sys.sunset * 1000)).toLocaleTimeString()
        }
    }
)
