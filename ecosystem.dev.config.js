module.exports = {
  apps: [
    {
      name: "dev-axio-sh",
      cwd: "/var/www/axio_sh_dev",
      script:
        "/home/debian/.local/share/fnm/node-versions/v22.22.0/installation/bin/npm",
      args: "run dev -- --turbopack -p 3311",
      watch: false,
      autorestart: false,
      max_restarts: 3,
      env: {
        NODE_ENV: "development",
        PORT: 3311,
      },
    },
  ],
};
