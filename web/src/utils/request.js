import axios from "axios";
import { message } from "antd";

const service = axios.create({
  baseURL: "http://localhost:9999",
  timeout: 30000, // 后台接口超时时间
});

// 请求拦截器
service.interceptors.request.use(
  (config) => {
    config.headers["Content-Type"] = "application/json;charset=utf-8";
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
service.interceptors.response.use(
  (response) => {
    let res = response.data;
    // 兼容服务端返回的字符串数据
    if (typeof res === "string") {
      res = res ? JSON.parse(res) : res;
    }
    return res;
  },
  (error) => {
    if (error.response && error.response.status === 404) {
      message.error("未找到请求接口");
    } else if (error.response && error.response.status === 500) {
      message.error("系统异常，请查看后端控制台报错");
    } else {
      console.error(error.message);
    }
    return Promise.reject(error);
  }
);

export default service;
