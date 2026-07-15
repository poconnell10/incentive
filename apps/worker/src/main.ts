import { Worker } from 'bullmq';

const redisUrl = new URL(process.env.REDIS_URL ?? 'redis://localhost:6379');

const connection = {
  host: redisUrl.hostname,
  port: Number(redisUrl.port || 6379),
  ...(redisUrl.password ? { password: redisUrl.password } : {}),
};

const worker = new Worker(
  'simulation',
  async (job) => {
    // Domain calculation dispatch will be added with the first persisted
    // simulation use case. The queue boundary is established here so Railway
    // and AWS can run the same worker image.
    return { simulationId: job.id, status: 'accepted' };
  },
  {
    connection,
  },
);

worker.on('failed', (job, error) => {
  console.error('Simulation job failed', { jobId: job?.id, error });
});

async function shutdown() {
  await worker.close();
  process.exit(0);
}

process.on('SIGINT', () => void shutdown());
process.on('SIGTERM', () => void shutdown());
