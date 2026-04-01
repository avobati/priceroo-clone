import dotenv from "dotenv";
import { neon } from "@neondatabase/serverless";
import { seedGroceryItems } from "../src/lib/seed-data";

dotenv.config({ path: ".env.local" });
dotenv.config();

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is required in .env.local or environment");
}

const sql = neon(process.env.DATABASE_URL);

async function main() {
  for (const item of seedGroceryItems) {
    await sql`
      INSERT INTO grocery_items (id, name, unit, category, prices, image_url, created_at, updated_at)
      VALUES (
        ${item.id},
        ${item.name},
        ${item.unit},
        ${item.category},
        ${JSON.stringify(item.prices)}::jsonb,
        ${item.imageUrl},
        NOW(),
        NOW()
      )
      ON CONFLICT (id)
      DO UPDATE SET
        name = EXCLUDED.name,
        unit = EXCLUDED.unit,
        category = EXCLUDED.category,
        prices = EXCLUDED.prices,
        image_url = EXCLUDED.image_url,
        updated_at = NOW()
    `;
  }

  console.log(`Seeded ${seedGroceryItems.length} grocery items.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
