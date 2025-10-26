import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";

const app = express();

app.use(
    "/api/users",
    createProxyMiddleware({
        target: "https://user-service-76d3.onrender.com",
        changeOrigin: true,
    })
);

app.use(
    "/api/products",
    createProxyMiddleware({
        target: "https://product-service-5bp2.onrender.com",
        changeOrigin: true,
    })
);

app.use(
    "/api/orders",
    createProxyMiddleware({
        target: "https://order-service-w452.onrender.com",
        changeOrigin: true,
    })
);


app.listen(3003, () => console.log("Gateway running on port 3003"));
