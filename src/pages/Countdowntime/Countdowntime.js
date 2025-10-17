import React, { useState, useEffect } from "react";
import "./Countdowntime.scss";

const Countdowntime = () => {
  const [timeLeft, setTimeLeft] = useState(0); // Thời gian còn lại tính theo giây
  const [targetDate, setTargetDate] = useState(null); // Thời gian mục tiêu người dùng chọn

  // Hàm tính thời gian còn lại từ thời điểm hiện tại đến thời gian mục tiêu
  const calculateTimeLeft = (targetDate) => {
    const now = new Date();
    const difference = targetDate - now;

    return Math.floor(difference / 1000); // Chuyển đổi từ mili giây sang giây
  };

  // Cập nhật thời gian còn lại mỗi giây nếu đã có thời gian mục tiêu
  useEffect(() => {
    if (targetDate) {
      const intervalId = setInterval(() => {
        const newTimeLeft = calculateTimeLeft(targetDate);
        setTimeLeft(newTimeLeft);

        if (newTimeLeft <= 0) {
          clearInterval(intervalId);
        }
      }, 1000);

      return () => clearInterval(intervalId); // Dọn dẹp khi component unmount
    }
  }, [targetDate]);

  // Hàm xử lý khi người dùng chọn ngày giờ
  const handleDateChange = (e) => {
    const selectedDate = new Date(e.target.value);
    setTargetDate(selectedDate);
  };

  // Chuyển đổi giây sang định dạng ngày, giờ, phút, giây
  const formatTimeLeft = () => {
    const days = Math.floor(timeLeft / (24 * 3600));
    const hours = Math.floor((timeLeft % (24 * 3600)) / 3600);
    const minutes = Math.floor((timeLeft % 3600) / 60);
    const seconds = timeLeft % 60;

    return (
      <div className="time">
        <span>
          {days}
          <span className="time-unit"> ngày : </span>
        </span>
        <span>
          {hours}
          <span className="time-unit"> giờ : </span>
        </span>
        <span>
          {minutes}
          <span className="time-unit"> phút : </span>
        </span>
        <span>
          {seconds}
          <span className="time-unit"> giây</span>
        </span>
      </div>
    );
  };

  return (
    <div className="work">
      <div className="header">
        <div className="header-title">COUNTDOWN TIMER</div>
        <div className="header-text">Chọn thời gian đếm ngược</div>
        <input
          className="header-inputdate"
          type="datetime-local"
          onChange={handleDateChange}
        />
      </div>

      <div className="abx">
        <div className="abxx">
          {targetDate ? (
            timeLeft > 0 ? (
              formatTimeLeft()
            ) : (
              "Hết thời gian!"
            )
          ) : (
            <span>Vui lòng chọn thời gian đếm ngược</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Countdowntime;
