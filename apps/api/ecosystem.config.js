module.exports = {
  apps: [
    {
      name: 'api',
      script: 'dist/main.js',
      exec_mode: 'cluster',
      instances: 'max',
      env: {
        NODE_ENV: 'production',
      },
    },
  ],
};
