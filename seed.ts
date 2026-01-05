import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { links } from './db/schema';

const DATABASE_URL =
  'postgresql://neondb_owner:npg_NbkaThMSu39g@ep-curly-sunset-aelywlin-pooler.c-2.us-east-2.aws.neon.tech/neondb?channel_binding=require&sslmode=require';
const sql = neon(DATABASE_URL);
const db = drizzle(sql);

async function seed() {
  console.log('Seeding database...');

  const userId = 'user_37ZgOOPF2CFiqn9qWL8jthWrh6b';

  const exampleLinks = [
    {
      clerkUserId: userId,
      targetUrl: 'https://github.com/vercel/next.js',
      shortCode: 'nextjs',
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    },
    {
      clerkUserId: userId,
      targetUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      shortCode: 'yt-vid',
      createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
    },
    {
      clerkUserId: userId,
      targetUrl: 'https://tailwindcss.com/docs',
      shortCode: 'tw-docs',
      createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
    },
    {
      clerkUserId: userId,
      targetUrl: 'https://ui.shadcn.com/',
      shortCode: 'shadcn',
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    },
    {
      clerkUserId: userId,
      targetUrl: 'https://www.typescriptlang.org/docs/',
      shortCode: 'ts-docs',
      createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
    },
    {
      clerkUserId: userId,
      targetUrl: 'https://orm.drizzle.team/',
      shortCode: 'drizzle',
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    },
    {
      clerkUserId: userId,
      targetUrl: 'https://clerk.com/docs',
      shortCode: 'clerk',
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    },
    {
      clerkUserId: userId,
      targetUrl: 'https://neon.tech/docs/introduction',
      shortCode: 'neon-db',
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    },
    {
      clerkUserId: userId,
      targetUrl: 'https://react.dev/',
      shortCode: 'react',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    },
    {
      clerkUserId: userId,
      targetUrl: 'https://www.linkedin.com/in/example',
      shortCode: 'linkedin',
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    },
  ];

  await db.insert(links).values(exampleLinks);

  console.log('✅ Seeding complete! Inserted 10 example links.');
}

seed()
  .catch((error) => {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  })
  .finally(() => {
    process.exit(0);
  });
