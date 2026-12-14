import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'

export const enquiries = pgTable('enquiries', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  company: text('company'),
  email: text('email').notNull(),
  phone: text('phone'),
  country: text('country'),
  machineSlug: text('machine_slug'),
  productType: text('product_type'),
  container: text('container'),
  output: text('output'),
  message: text('message'),
  source: text('source').notNull().default('contact'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})
