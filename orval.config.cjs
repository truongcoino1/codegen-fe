/** @type {import('orval').Config} */
module.exports = {
  api: {
    input: './openapi.json',
    output: {
      target: './src/generated/api.ts',
      client: 'react-query',
      httpClient: 'fetch',
    },
  },
};
