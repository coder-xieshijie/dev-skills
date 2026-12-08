# Vertical search engine series: concept color binding

Locked before the first diagram. Categories follow [`references/domains/vertical-search.md`](../../references/domains/vertical-search.md).

accent-mode: multi-role (coral, azure, iris, glacier)
skin: light

## Concept → token → shape

| Concept category | Components | Token | Shape |
|---|---|---|---|
| 在线检索 (online retrieval) | Query 理解 · 多路召回 · 排序 · 结果组装 | `C.coral` Sunset Coral (focal) | Rounded card (`rx=14–16`) inside `C.coral` `frame()` |
| 用户与队列 (entry & queues) | 用户 / 搜索框 · URL 抓取队列 | `C.azure` Azure Sky | Card for callers; `channel()` for URL queue |
| 离线建库 (offline indexing) | 爬虫 · 解析抽取 · 去重清洗 · 建索引 | `C.glacier` Glacier Indigo | Rounded card inside `C.glacier` `frame()` |
| 模型 (models) | Embedding 模型 · 排序模型 | `C.iris` Iris Violet | Rounded card (`rx=14`) |
| 存储 (storage) | 倒排索引 · 正排库 · 向量库 (总览合并为索引存储) | `C.store` neutral stone | Rounded card (`rx=14`) |
| 数据源 (data sources) | 目标网站 · 合作方 Feed · 开放 API | `C.external` neutral mist | Rounded card (`rx=14`) |

## Rulings on ambiguous concepts

- 向量库 (vector store) → 存储 (`C.store`), not a model (`C.iris`). Only the Embedding 模型 that computes vectors is `C.iris`.
