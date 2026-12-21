module.exports = {
  apps: [{
    name: 'directtyresolutions',
    script: 'npm',
    args: 'start',
    interpreter: 'none',
    exec_mode: 'fork',
    autorestart: true,
    watch: false,
    env: {
      PORT: 3015
    }
  }]
};