# Natural-language candidate search using Elasticsearch with a local AI agent (Ollama)

## What this POC demonstrates
- CVs indexed in Elasticsearch
- Semantic + keyword search
- Local AI agent (Ollama) interprets recruiter queries
- Node.js + TypeScript
- Fully explainable, auditable pipeline

## Asumptions
- Node.js ≥ 18
- Docker
- Ollama installed
- Model already pulled: llama3:8b-instruct-q4_K_M

## How to run
### 1. `npx ts-node setup.ts`
This creates an Elasticsearch index.
### 2. `npx ts-node seed.ts`
This seeds the new index with sample candidates.
### 3. `npx ts-node app.ts`
Runs the application, look at the `Flow` section for details.

## Flow

```
Recruiter Query
   ↓
Ollama (interprets intent → search terms)
   ↓
Elasticsearch (search candidates)
   ↓
Ollama (summarises results)
   ↓
Console Output
```

## FAQ

### Elasticsearch not installed locally
```
docker run -d \
  --name es-poc \
  -p 9200:9200 \
  -e "discovery.type=single-node" \
  -e "xpack.security.enabled=false" \
  docker.elastic.co/elasticsearch/elasticsearch:8.11.1
```

