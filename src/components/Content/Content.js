import React from "react";
import "./Content.scss";
import Topic from "./Topic/Topic";
import Detail from "./Detail/Detail";
import { useParams } from "react-router-dom";
import Calc from "../../pages/Calc/Calc";
import ProductList from "../../pages/ProductList/ProductList";
import TodoList from "../../pages/TodoList/TodoList";
import Weather from "../../pages/Weather/Weather";
import Formvalidate from "../../pages/Formvalidate/Formvalidate";
import Countdowntime from "../../pages/Countdowntime/Countdowntime";
import Articlelist from "../../pages/Articlelist/Articlelist";
import PostDetail from "../../pages/Articlelist/PostDetail";

const Content = () => {
  const { topic, id } = useParams();
  const topics = {
    calc: {
      topicName: "Calc",
      detailItems: ["Sử dụng React để tạo ứng dụng."],
      Component: Calc,
    },
    weather: {
      topicName: "Weather",
      detailItems: [
        "Xem thời tiết các địa điểm.",
        "API sử dụng: Openweathermap.",
      ],
      Component: Weather,
    },
    productlist: {
      topicName: "Product List",
      detailItems: [
        "Lấy dữ liệu sản phẩm từ API https://vsport.onrender.com/api/product.",
        "Tạo component cha hiển thị danh sách sản phẩm (tên, giá) và truyền dữ liệu qua Props đến component con để hiển thị chi tiết sản phẩm.",
      ],
      Component: ProductList,
    },
    todolist: {
      topicName: "TodoList",
      detailItems: [
        "Tạo ứng dụng To-do List có thể thêm/sửa/xóa công việc.",
        "Tạo nút “Toggle” để bật/tắt trạng thái đổi màu.",
      ],
      Component: TodoList,
    },
    formvalidate: {
      topicName: "Form Validate",
      detailItems: [
        "Tạo form đăng ký người dùng với các trường (tên, email, mật khẩu) và lưu dữ liệu vào State.",
        "Thêm kiểm tra validation: email phải hợp lệ và mật khẩu ít nhất 8 ký tự",
      ],
      Component: Formvalidate,
    },
    countdowntime: {
      topicName: "Countdown Timer",
      detailItems: [
        "Tạo ứng dụng đếm ngược thời gian đến một thời điểm nhất định bằng useEffect.",
      ],
      Component: Countdowntime,
    },
    articlelist: {
      topicName: "Article List",
      detailItems: [
        "Sử dụng API public: JSONPlaceholder để lấy danh sách bài viết, hiển thị tiêu đề và mô tả ngắn.",
      ],
      Component: Articlelist,
    },
  };

  const currentTopic = topics[topic] || {
    topicName: "Unknown",
    detailItems: [],
    Component: null,
  };

  if (topic === "articlelist" && id) {
    return <PostDetail />; // Render chi tiết bài viết nếu có id
  }

  const RenderedComponent = currentTopic.Component;

  return (
    <>
      <div className="content_wrapper">
        <Topic topicName={currentTopic.topicName} />
        <Detail items={currentTopic.detailItems} />
      </div>
      <div className="content_container">
        {RenderedComponent ? <RenderedComponent /> : <div>Topic not found</div>}
      </div>
    </>
  );
};

export default Content;
