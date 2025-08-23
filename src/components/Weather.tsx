

import {useAppSelector} from "../app/hooks.ts";

const Weather = () => {
    const weather = useAppSelector(state => state.weather);
    const message = useAppSelector(state => state.message);

    return (
        <div className={'infoWeath'}>
            {!message &&
                <ul className={'weather-list'}>
                    <li>Location: {weather.country}, {weather.city}</li>
                    <li>Temp: {weather.temp}</li>
                    <li>Pressure: {weather.pressure}</li>
                    <li>Sunset: {weather.sunset}</li>
                </ul>
            }
            {message}
        </div>
    )

}

export default Weather;