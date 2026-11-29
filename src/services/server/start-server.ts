/**
 * Start Server
 * Initializes and starts the Express server
 */

import type { Express } from 'express';

type ServerConfig = {
  port: number;
  environment: string;
};

/**
 * Binds the HTTP server. Express 5 calls the listen callback with an error instead of throwing,
 * so a busy port is reported here and exits non-zero (otherwise nodemon shows a "clean exit").
 */
export const startServer = (app: Express, config: ServerConfig): void => {
  const { port, environment } = config;

  app.listen(port, (error?: Error) => {
    if (error) {
      const code = (error as NodeJS.ErrnoException).code;
      console.error(
        code === 'EADDRINUSE'
          ? `❌ [startServer] Port ${port} is already in use. Stop the other process (lsof -nP -iTCP:${port} -sTCP:LISTEN) or set PORT in .env (and NEXT_PUBLIC_SERVER_URL in the web app).`
          : `❌ [startServer] Failed to listen on port ${port}`,
        error,
      );
      process.exit(1);
    }
    console.log('');
    console.log('='.repeat(50));
    console.log(`🚀 My Fundraise Express Server`);
    console.log('='.repeat(50));
    console.log(`Environment: ${environment}`);
    console.log(`Port: ${port}`);
    console.log(`URL: http://localhost:${port}`);
    console.log(`Health Check: http://localhost:${port}/api/health`);
    console.log('='.repeat(50));
    console.log('');
  });
};
