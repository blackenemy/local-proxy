import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();

// Load environment variables with defaults
const getTarget = (defaultTarget) => process.env[defaultTarget];

// Logging middleware for incoming connections
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  console.log(`  Headers:`, req.headers);
  next();
});

// auth service
app.use(
  "/auth/v1",
  createProxyMiddleware({
    target: getTarget("AUTH_SERVICE"),
    changeOrigin: true,
  })
);

// auth storage
app.use(
  "/storage/v1",
  createProxyMiddleware({
    target: getTarget("STORAGE_SERVICE"),
    changeOrigin: true,
  })
);

// appointment-bc
app.use(
  "/appointment-bc/v1",
  createProxyMiddleware({
    target: getTarget("APPOINTMENT_BC"),
    changeOrigin: true,
  })
);

// system-admin-bc/v1
app.use(
  "/system-admin-bc/v1",
  createProxyMiddleware({
    target: getTarget("SYSTEM_ADMIN_BC"),
    changeOrigin: true,
  })
);

// opd-bc/v1
app.use(
  "/opd-bc/v1",
  createProxyMiddleware({
    target: getTarget("OPD_BC"),
    changeOrigin: true,
  })
);

// iam/v1
app.use(
  "/iam/v1",
  createProxyMiddleware({
    target: getTarget("IAM_SERVICE"),
    changeOrigin: true,
  })
);

// emr-bc/v1
app.use(
  "/emr-bc/v1",
  createProxyMiddleware({
    target: getTarget("EMR_BC"),
    changeOrigin: true,
  })
);

// masters/v1
app.use(
  "/masters/v1",
  createProxyMiddleware({
    target: getTarget("MASTERS_SERVICE"),
    changeOrigin: true,
  })
);

// admission-center-bc/v1
app.use(
  "/admission-center-bc/v1",
  createProxyMiddleware({
    target: getTarget("ADMISSION_CENTER_BC"),
    changeOrigin: true,
  })
);

app.listen(8080, () => {
  console.log("🚀 Dev Proxy running at http://localhost:8080");
});
