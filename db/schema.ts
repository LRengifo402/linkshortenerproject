import { pgTable, text, timestamp, uuid, index } from 'drizzle-orm/pg-core';

export const links = pgTable(
  'links',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    clerkUserId: text('clerk_user_id').notNull(),
    targetUrl: text('target_url').notNull(),
    shortCode: text('short_code').notNull().unique(),
    createdAt: timestamp('created_at', { mode: 'date', withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { mode: 'date', withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => ({
    clerkUserIdIdx: index('clerk_user_id_idx').on(table.clerkUserId),
    shortCodeIdx: index('short_code_idx').on(table.shortCode),
  })
);
