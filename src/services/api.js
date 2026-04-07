import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:8181/api", // Lưu ý: Spring Boot của bạn đang chạy ở port 8181 (như trong config database)
  headers: {
    "Content-type": "application/json",
  },
});

export default apiClient;