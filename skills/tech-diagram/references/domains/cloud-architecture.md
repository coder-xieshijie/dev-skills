# Cloud and service architecture: concept → color dictionary

Use for architecture, deployment and security-boundary diagrams of services and platforms. Follows [`../palette.md`](../palette.md): in single-focal diagrams keep context nodes in `C.neutral` / `C.store` / `C.external` and highlight only the focal subsystem in `C.coral`; in multi-domain overviews or multi-diagram sets bind up to 4 active accents as below.

## Role mapping

| Token | Category in this domain | Common aliases | Default rounded primitive |
|---|---|---|---|
| **`C.coral`** *(default focal)* | Protagonist control plane or core service | control plane · orchestrator · scheduler · core business API · policy controller | `node()` / `bnode()` (`rx=16`, `badge: 'FOCAL'`); `frame()` (`rx=20`) for trusted core zone |
| **`C.azure`** | Callers, ingress, gateways, transport buses | user · web/mobile/CLI client · API gateway · ingress/egress proxy · load balancer · message bus · stream | `node()` (`rx=14`) for clients/gateways; `channel()` (`rx=18`) for queues and streams |
| **`C.iris`** | Models, algorithms, stateful coordinators | model endpoint · inference service · ranking/embedding engine · policy evaluator | `node()` (`rx=14`) |
| **`C.glacier`** | Isolated execution & worker fleets | sandbox · MicroVM · Firecracker pool · ephemeral container · worker runtime | `stack()` for isolated pools (`× N`); `frame()` (`rx=20`) for sandbox zone |
| **`C.store`** *(neutral)* | Data at rest | PostgreSQL · Redis · object storage · session volume · audit log · secret vault | `node()` (`rx=14`); `taskCard()` for an individual artifact |
| **`C.external`** *(neutral)* | Outside dependencies | third-party SaaS · upstream vendor · public internet · customer webhook | `node()` (`rx=14`) |
| **`C.error`** *(plum)* | Denied, blocked, circuit-open | default deny · blocked egress · 403/409 · quota exceeded | Double-ring Pill Gate (`decision()`); `RED` dashed plum connectors |
| **`C.warn`** *(amber)* | Soft threshold or degraded path | rate-limit warning · retry backoff · soft watermark | `pill()` or dashed amber connector |
