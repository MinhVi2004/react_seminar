// App.js
import React, { useState } from "react";
import InputField from "../components/InputField";
import "../App.scss";

function Login() {
  const [loginValue, setLoginValue] = useState("");
  const [password, setPassword] = useState("");

  // Hàm validate cho email hoặc phone
  const validateLoginValue = (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^0[0-9]{9,10}$/;

    if (typeof value !== "string" || value.trim() === "") {
      return "Email or phone number is required";
    }
    if (!emailRegex.test(value) && !phoneRegex.test(value)) {
      return "Please enter a valid email or phone number";
    }
    return "";
  };

  // Hàm validate cho mật khẩu
  const validatePassword = (value) => {
    if (typeof value !== "string" || value.trim() === "")
      return "Password is required";
    if (value.length < 6) return "Password must be at least 6 characters";
    return "";
  };

  // Hàm xử lý khi nhấn nút submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const emailOrPhoneError = validateLoginValue(loginValue);
    const passwordError = validatePassword(password);

    // Kiểm tra nếu cả hai lỗi đều rỗng
    if (emailOrPhoneError === "" && passwordError === "") {
      alert("Login successfully!");
      // Thêm logic submit dữ liệu hoặc reset form tại đây
      setLoginValue("");
      setPassword("");
    } else {
      // Hiển thị các lỗi (có thể dùng console.log hoặc setError state để hiển thị trên giao diện)
      if (emailOrPhoneError) console.log(emailOrPhoneError);
      if (passwordError) console.log(passwordError);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-validation">
      <h1>LOGIN FORM</h1>

      {/* Trường nhập liệu Email hoặc Phone */}
      <InputField
        label="Email or Phone Number"
        value={loginValue}
        onChange={(e) => setLoginValue(e.target.value)}
        validate={validateLoginValue}
      />

      {/* Trường nhập liệu Mật khẩu */}
      <InputField
        label="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        validate={validatePassword}
        type="password"
      />

      <button type="submit">Login</button>
    </form>
  );
}

export default Login;
