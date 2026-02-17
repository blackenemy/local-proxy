module.exports = {
  apps: [
    {
      name: "local-proxy",
      script: "./index.js",
      interpreter: "node",
      instances: 1,
      exec_mode: "fork",
      env_file: ".env",
      env_production: {
        env_file: ".env.production",
      },
      // Auto restart
      watch: false,
      ignore_watch: ["node_modules", "logs"],

      // Logs
      out_file: "logs/out.log",
      error_file: "logs/error.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss Z",

      // Performance
      max_memory_restart: "500M",
      max_restarts: 10,
      min_uptime: "10s",
    },
  ],
};
