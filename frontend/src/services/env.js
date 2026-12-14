const metaEnv = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};

export const ENV = {
  apiBaseUrl: metaEnv.VITE_API_BASE_URL || '/api',
  appName: metaEnv.VITE_APP_NAME || 'DockerFlow',
  appVersion: metaEnv.VITE_APP_VERSION || '1.0.0',
  githubUrl:
    metaEnv.VITE_GITHUB_URL || 'https://github.com/your-username/docker-jenkins-github-actions-cicd',
  mode: metaEnv.MODE || 'development',
};
