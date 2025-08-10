const asyncRequest = require("async-request");
const getWeather = async (location) => {
    const access_key = "c4e97d97053dc647ee8b81beb14f47c0";
    const url = `https://api.weatherstack.com/current?access_key=${access_key}&query=${location}`;
    try {
        const res = await asyncRequest(url);
        const data = JSON.parse(res.body);
        const weather = {
            isSuccess: true,
            region: data.location.region,
            country: data.location.country,
            temperature: data.current.temperature,
            wind_speed: data.current.wind_speed,
            precip: data.current.precip,
            cloudcover: data.current.cloudcover,
        };
        console.log(weather);
        return weather;
    } catch (error) {
        console.log(error);
        return {
            isSuccess: false,
            error,
        };
    }
};
//getWeather("New York");

const express = require("express");
const app = express();
const path = require("path");

const pathPublic = path.join(__dirname, "./public");
console.log(pathPublic);
app.use(express.static(pathPublic));

app.get("/", async (req, res) => {
    const params = req.query;

    const location = params.address;
    const weather = await getWeather(location);
    console.log(weather);
    if (location) {
        res.render("weather", {
            status: true,
            region: weather.region,
            country: weather.country,
            temperature: weather.temperature,
            wind_speed: weather.wind_speed,
            precip: weather.precip,
            cloudcover: weather.cloudcover,
        });
    } else {
        res.render("weather", {
            status: false,
        });
    }
});
app.set("view engine", "hbs");

const port = 7000;
app.listen(7000, () => {
    console.log(`app run on port http://localhost:${port}`);
});
