import "./Weather.scss";
import search_icon from "../../assets/img/search.png";
import cloud_icon from "../../assets/img/cloud.png";
import clear_icon from "../../assets/img/clear.png";
import rain_icon from "../../assets/img/rain.png";
import drizzle_icon from "../../assets/img/drizzle.png";
import snow_icon from "../../assets/img/snow.png";
import wind_icon from "../../assets/img/wind.png";
import humidity_icon from "../../assets/img/humidity.png";
import { useState, useEffect } from "react";

const api = {
  key: "3a2f9e0ce3b6d020dd34c876577faf5d",
  base: "https://api.openweathermap.org/data/2.5/",
};

const formatDate = (timestamp) => {
  const date = new Date(timestamp * 1000); // Chuyển đổi timestamp từ giây sang mili giây
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",

    hour12: false,
  };
  return date.toLocaleDateString("en-US", options);
};

const Weather = () => {
  const [search, setSearch] = useState("Ho Chi Minh");
  const [weather, setWeather] = useState({});

  const btn_search = () => {
    console.log("Đã ấn tìm kiếm!");
    console.log(search);
    fetch(`${api.base}weather?q=${search}&appid=${api.key}&units=metric`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Không tìm thấy thành phố");
        }
        return response.json();
      })
      .then((data) => {
        setWeather(data); // Lưu dữ liệu thời tiết vào state
        console.log(data); // Xem dữ liệu thời tiết trả về từ API
      })
      .catch((error) => {
        console.error("Có lỗi xảy ra:", error);
      });
  };

  useEffect(() => {
    btn_search(); // Gọi hàm tìm kiếm khi ứng dụng khởi động
  }, []); // Mảng rỗng đảm bảo chỉ chạy khi khởi động

  const getWeatherIcon = (main) => {
    switch (main) {
      case "Clear":
        return clear_icon;
      case "Clouds":
        return cloud_icon;
      case "Rain":
        return rain_icon;
      case "Drizzle":
        return drizzle_icon;
      case "Snow":
        return snow_icon;
      case "Wind":
        return wind_icon;
      default:
        return clear_icon;
    }
  };

  return (
    <div className="weather">
      {/* HEADER */}
      <h>Weather App</h>
      <div className="search-bar">
        {/* SEARCH BOX */}

        <input
          type="text"
          placeholder="Enter City..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={btn_search} className="search">
          <img src={search_icon} alt="" />
        </button>
      </div>
      <div className="box-weather">
        {typeof weather.main !== "undefined" ? (
          <div className="box-content">
            <div className="col-1">
              {/* WEATHER ICON & TEMPERATURE */}
              <div className="weather-left">
                <img
                  src={getWeatherIcon(weather.weather[0]?.main)}
                  alt="Weather Icon"
                  className="weather-icon"
                />
                <p className="data">{weather.weather[0]?.description}</p>
              </div>
              <div className="weather-right">
                <p className="temperature">{weather.main.temp} °C</p>
                <p className="location">
                  {weather.name}, {weather.sys.country}
                </p>
                {/* DATE AND TIME */}
                <div className="date-time">
                  <p>{formatDate(weather.dt)}</p>
                </div>
              </div>
            </div>
            <div className="col-2">
              {/* LEFT & RIGHT DESCRIPTIONS */}
              <div className="weather-left">
                <div className="humidity">
                  <img src={humidity_icon} alt="" className="humidity-icon" />
                  <p>{weather.main.humidity}%</p>
                  <span>Humidity</span>
                </div>
              </div>
              <div className="weather-right">
                <div className="wind-speed">
                  <img src={wind_icon} alt="" className="wind-icon" />
                  <p>{weather.wind.speed} m/s</p>
                  <span>Wind Speed</span>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default Weather;
