import { Client } from "@elastic/elasticsearch";

const client = new Client({ node: "http://localhost:9200" });

const candidates = [
  {
    name: "Alice Müller",
    title: "Senior Backend Engineer",
    skills: "Node.js, TypeScript, Kafka, PostgreSQL",
    experienceYears: 7,
    summary: "Backend engineer with event-driven systems experience."
  },
  {
    name: "Brian Smith",
    title: "Full Stack Engineer",
    skills: "React, Node.js, AWS",
    experienceYears: 4,
    summary: "Full stack developer with cloud experience."
  },
  {
    name: "Carla Rossi",
    title: "Data Engineer",
    skills: "Python, Spark, Kafka, AWS",
    experienceYears: 6,
    summary: "Data pipelines and streaming specialist."
  }
];

async function seed() {
  for (const c of candidates) {
    await client.index({
      index: "candidates",
      document: c
    });
  }
  await client.indices.refresh({ index: "candidates" });
  console.log("Seeded candidates");
}

seed();
