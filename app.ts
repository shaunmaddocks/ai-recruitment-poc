import { Client } from "@elastic/elasticsearch";
import axios from "axios";

const es = new Client({ node: "http://localhost:9200" });

async function askAgent(prompt: string): Promise<string> {
  const res = await axios.post("http://localhost:11434/api/generate", {
    model: "llama3:8b-instruct-q4_K_M",
    prompt,
    stream: false
  });

  return res.data.response.trim();
}

async function searchCandidates(userQuery: string) {
  //agent extracts search intent
  const intentPrompt = `
Extract search keywords and constraints from this recruiter query.
Return a short keyword phrase only.

Query:
"${userQuery}"
`;

  const keywords = await askAgent(intentPrompt);

  //Elasticsearch keyword search
  const result = await es.search({
    index: "candidates",
    size: 5,
    query: {
      multi_match: {
        query: keywords,
        fields: ["title", "skills", "summary"]
      }
    }
  });

  const hits = result.hits.hits.map(h => h._source);

  //agent summarises results
  const summaryPrompt = `
You are helping a recruiter.
Summarise the following candidates briefly and explain why they match.

Candidates:
${JSON.stringify(hits, null, 2)}
`;

  const summary = await askAgent(summaryPrompt);

  console.log("\n=== Recruiter Query ===");
  console.log(userQuery);

  console.log("\n=== AI Interpreted Keywords ===");
  console.log(keywords);

  console.log("\n=== AI Summary ===");
  console.log(summary);
}

searchCandidates(
  "I need a senior engineer with Kafka and backend experience"
);
