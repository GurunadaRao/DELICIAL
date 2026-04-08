# 10 Chatbot Graph-RAG Architecture

## 1. Objective

Add an AI chatbot to Delicial that can answer user questions with grounded, context-aware responses using Graph-RAG principles.

Primary outcomes:

1. Improve self-service support and menu discovery.
2. Reduce drop-off during ordering and reservation journeys.
3. Provide trustworthy answers from business-approved data.

## 2. Why Graph-RAG

Traditional RAG uses vector similarity only. Graph-RAG combines:

1. Graph reasoning over entity relationships.
2. Retrieval over unstructured documents.
3. Context assembly from both graph paths and chunks.

This improves multi-hop questions such as:

- "Suggest spicy vegetarian dishes under 300 and pair with drinks."
- "Which reservation slots are available near 8 PM and good for birthdays?"

## 3. High-Level Architecture

## Components

1. Chat UI (client)
   - Conversational widget + suggested prompts
   - Streamed response rendering
2. Chat Orchestrator API (server)
   - Prompt construction
   - Retrieval orchestration
   - Tool routing and policy checks
3. Graph Store
   - Entities: Product, Category, Ingredient, Allergen, Offer, ReservationSlot, FAQTopic
   - Relationships: BELONGS_TO, CONTAINS, PAIRS_WITH, HAS_ALLERGEN, AVAILABLE_AT
4. Vector Store
   - Embedded chunks from docs, FAQs, policy text, product descriptions
5. LLM Provider
   - Generation and optional reranking
6. Guardrail Layer
   - Safety, PII filtering, hallucination checks, citation enforcement
7. Observability
   - Trace spans, retrieval quality metrics, answer rating feedback

## 4. Data Modeling for Graph-RAG

## Example Nodes

1. Product(id, name, price, spiceLevel, isVeg)
2. Category(id, name)
3. Ingredient(id, name)
4. Allergen(id, name)
5. Offer(id, title, discount, validity)
6. ReservationSlot(id, date, time, capacity, status)
7. FAQ(id, question, answer)

## Example Edges

1. Product -> BELONGS_TO -> Category
2. Product -> CONTAINS -> Ingredient
3. Product -> HAS_ALLERGEN -> Allergen
4. Product -> PAIRS_WITH -> Product
5. Offer -> APPLIES_TO -> Product/Category
6. ReservationSlot -> AVAILABLE_FOR -> Occasion

## 5. Retrieval Pipeline

1. Query understanding
   - Intent detection (menu, reservation, support, policy)
   - Entity extraction
2. Graph retrieval
   - Neighborhood expansion from extracted entities
   - Path scoring for relevance
3. Vector retrieval
   - Top-k chunk retrieval from embeddings
4. Fusion and reranking
   - Merge graph + vector context
   - Optional rerank based on relevance and freshness
5. Response generation
   - LLM generates answer with citations and confidence hints
6. Post-processing
   - Enforce policy constraints
   - Add fallback if confidence is low

## 6. API Design

## Endpoints

1. POST /api/v1/chat/session
   - Create chat session, return sessionId
2. POST /api/v1/chat/message
   - Input: sessionId, message, context
   - Output: streamed answer, citations, actions
3. GET /api/v1/chat/history/:sessionId
4. POST /api/v1/chat/feedback
   - thumbs up/down + reason

## Response Contract (message)

- success
- data:
  - answer
  - citations[]
  - actions[]
  - confidenceScore
  - traceId

## 7. Security and Governance

1. Prevent prompt injection through system-level policy templates.
2. Block sensitive operations from direct model execution.
3. Require tool-level permission checks for reservation/order actions.
4. Redact PII in logs and prompts.
5. Keep source-of-truth docs versioned and access-controlled.

## 8. Quality Metrics

1. Grounded answer rate (citation-backed)
2. Hallucination rate
3. Retrieval precision@k
4. User satisfaction (thumbs up ratio)
5. Deflection rate for support queries

## 9. Implementation Plan (Incremental)

## Phase A: Foundation

1. Define chatbot scope and intents.
2. Build FAQ + policy corpus ingestion.
3. Set up vector index and baseline retrieval.

## Phase B: Graph Layer

1. Build graph schema for products/offers/reservations.
2. Create graph ETL sync from core DB.
3. Add graph retrieval and path scoring.

## Phase C: Orchestration

1. Build retrieval fusion pipeline.
2. Add citations and confidence scoring.
3. Integrate chat widget in client app.

## Phase D: Hardening

1. Add guardrails and prompt security tests.
2. Add feedback loop and quality dashboards.
3. Optimize latency and cache frequent intents.

## 10. Risks and Mitigations

1. Hallucinated answers
   - Mitigation: strict citation requirement and low-confidence fallback.
2. Data staleness between DB and graph index
   - Mitigation: CDC or scheduled sync with freshness checks.
3. Cost overruns from LLM usage
   - Mitigation: retrieval-first policy, caching, model tiering.
4. Sensitive data leakage
   - Mitigation: PII redaction and scoped context retrieval.
