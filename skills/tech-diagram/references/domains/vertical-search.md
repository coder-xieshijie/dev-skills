# Vertical search engine: concept → color dictionary

Use for search, crawler, indexing and retrieval-and-ranking diagram sets (worked example: [`../../examples/vertical-search/diagram-binding.md`](../../examples/vertical-search/diagram-binding.md)).

## Role mapping

| Token | Category in this domain | Common aliases | Default rounded primitive |
|---|---|---|---|
| **`C.coral`** *(default focal)* | Online retrieval & ranking path | query understanding · recall · coarse/fine ranking · result assembly | `node()` (`rx=14–16`) inside a `C.coral` `frame()` (`rx=20`) |
| **`C.azure`** | Caller entry & async queues | user · search bar · API caller · crawl URL queue · update stream | `node()` for callers; `channel()` for queues |
| **`C.glacier`** | Offline indexing pipeline | fetcher/crawler · parser · deduplication · index builder | `node()` inside a `C.glacier` `frame()` |
| **`C.iris`** | Scoring & embedding models | embedding model · reranker · query rewrite model | `node()` (`rx=14`) |
| **`C.store`** *(neutral)* | Index & document storage | inverted index · vector index · forward store · cache | `node()` (`rx=14`) |
| **`C.external`** *(neutral)* | Crawled web & partner feeds | target sites · partner APIs · external feeds | `node()` (`rx=14`) |
| **`C.error`** *(plum)* | Degradation & crawl blocks | timeout fallback · circuit breaker · robots/anti-bot reject | `decision()` Pill Gate + `RED` dashed plum path |
