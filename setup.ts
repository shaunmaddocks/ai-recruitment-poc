import { Client } from "@elastic/elasticsearch";

const client = new Client({ node: "http://localhost:9200" });

async function setup() {
  const exists = await client.indices.exists({ index: "candidates" });
  if (exists) return;

  await client.indices.create({
    index: "candidates",
    mappings: {
      properties: {
        name: { type: "text" },
        title: { type: "text" },
        skills: { type: "text" },
        experienceYears: { type: "integer" },
        summary: { type: "text" }
      }
    }
  });

  console.log("Index created");
}

setup();
