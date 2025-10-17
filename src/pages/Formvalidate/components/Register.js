// App.js
import React, { useState } from "react";
import InputField from "../components/InputField";
import "../App.scss";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");

  // Hàm validate cho từng trường nhập liệu
  const validateName = (value) => {
    if (!value || value.trim() === "") return "Name is required";
    if (value.length < 3) return "Name must be at least 3 characters";
    return "";
  };

  const validateEmail = (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value || value.trim() === "") return "Email is required";
    if (!emailRegex.test(value)) return "Invalid email address";
    return "";
  };

  const validatePassword = (value) => {
    if (password !== confirmPassword)
      document.getElementById("confirm-password-error").innerHTML =
        "Passwords do not match";
    else if (document.getElementById("confirm-password-error").innerHTML !== "")
      document.getElementById("confirm-password-error").innerHTML = "";
    if (!value || value.trim() === "") return "Password is required";
    if (value.length < 6) return "Password must be at least 6 characters";
    return "";
  };

  const validateConfirmPassword = (value) => {
    if (!value || value.trim() === "") return "Confirm Password is required";
    if (value !== password) return "Passwords do not match";
    return "";
  };

  const validatePhone = (value) => {
    const phoneRegex = /^0[0-9]{9,10}$/;
    if (!value || value.trim() === "") return "Phone number is required";
    if (!phoneRegex.test(value)) return "Invalid phone number";
    return "";
  };

  // Hàm xử lý khi nhấn nút submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Gọi hàm validate cho từng trường
    const nameError = validateName(name);
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    const confirmPasswordError = validateConfirmPassword(confirmPassword);
    const phoneError = validatePhone(phone);

    // Kiểm tra nếu có lỗi ở bất kỳ trường nào
    if (
      nameError ||
      emailError ||
      passwordError ||
      confirmPasswordError ||
      phoneError
    ) {
      alert("Please fill out all fields correctly.");
      return;
    }

    // Nếu không có lỗi, hiển thị thông báo và reload lại trang
    if (window.confirm("Do you want to sign up?")) {
      alert("Sign up successfully!");
      window.location.reload();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-validation">
      <h1>REGISTER FORM</h1>

      <InputField
        label="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        validate={validateName}
      />

      <InputField
        label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        validate={validateEmail}
      />

      <InputField
        id="password"
        label="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        validate={validatePassword}
        type="password"
      />

      <InputField
        id="confirm-password-error"
        label="Confirm Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        validate={validateConfirmPassword}
        type="password"
      />

      <InputField
        label="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        validate={validatePhone}
      />

      <button type="submit">Sign up</button>
    </form>
  );
}

export default Register;
