module.exports = {
  apps: [
    {
      name: "app-axio-sh",
      cwd: "/var/www/axio_sh",
      script:
        "/home/debian/.local/share/fnm/node-versions/v22.22.0/installation/bin/npm",
      args: "start -- -p 3310",
      env: {
        NODE_ENV: "production",
        PORT: 3310,
      },
    },
  ],
};
