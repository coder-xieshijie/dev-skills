# Visual references for technical diagrams

The existing tech-diagram skill uses the same role colors and shapes across a document, traces each arrow to its source, and checks the exported layout. These public examples explore other ways to explain a mechanism or help a reader navigate a system. The observations describe the authors’ published examples. Generation quality on a shared input has yet to be tested.

## Ten styles for system and software architecture

These examples cover deployments, platforms, networks and application boundaries. The X counts are likes on the cited posts. GitHub stars belong to the listed projects. Counts were checked on December 8, 2026. The drafting paper example was selected for its treatment of interfaces and labels.

| Style | Architecture example | Audience signal | What to study |
| --- | --- | --- | --- |
| Isometric infrastructure | [Client · Server · Storage](https://github.com/markmanx/isoflow) | GitHub 1,751 ★ | A shared tile groups server and storage, while the upload link follows the ground grid. |
| Drafting paper | [Edge & app tier](https://github.com/keilr/netdiagram/blob/main/docs/example.svg) | GitHub 1 ★ | Grid, orthogonal wiring, port labels and a drawing title block turn a DMZ deployment into an engineering schematic. |
| Network constellation | [1,500 microservices at Monzo](https://x.com/JackKleeman/status/1190354757308862468) | X 2,343 likes | Faint blue edges each represent an enforced allow rule between services in the 2019 network. |
| Monochrome rails | [Supabase architecture](https://github.com/supabase/supabase/blob/3a3661019f4f7dd79a5941bc379741bf45396047/apps/docs/public/img/supabase-architecture.svg) | GitHub 115,997 ★ | Envoy and PostgreSQL span the width; each route lines up with its service. |
| Chalkboard | [Twitter Architecture 2022](https://x.com/alexxubyte/status/1594008281340530688) | X 25,286 likes | A large pink Timeline Mixer anchors the 2022 redraw, with the client on its left and candidate sources on its right. |
| Paired architecture plates | [Prime Video monitoring](https://x.com/alexxubyte/status/1655601921322012673) | X 1,596 likes | Matching module labels make the change from distributed detectors to a single ECS process visible in the monitoring subsystem. |
| Subsystem atlas | [Linux kernel map](https://github.com/makelinux/linux_kernel_map/blob/main/LKM.svg) | GitHub 1,223 ★ | Functional columns cross abstraction layers so a subsystem can be located by two independent coordinates. |
| Radial honeycomb | [Domain-Driven Hexagon](https://github.com/Sairyss/domain-driven-hexagon#diagram) | GitHub 15,056 ★ | Entities and aggregates occupy the center; services surround them, with primary and secondary adapters on opposite sides. |
| Cloud product icons | [Clustered Web Services](https://github.com/mingrammer/diagrams/blob/master/website/static/img/clustered_web_services_diagram.png) | GitHub 42,844 ★ | Product glyphs encode network, compute and storage, and repeated instances expose deployment multiplicity. |
| Monospace schematic | [Distributed Switch Architecture](https://github.com/torvalds/linux/blob/master/Documentation/networking/dsa/dsa.rst#L324-L357) | GitHub 257,706 ★ | Matching port names align the driver and switch, while one line marks the software/hardware boundary. |

### A drafting sheet for the webhook control plane

Figure 1 expands the four components inside the control plane of the [webhook example](../skills/tech-diagram/examples/zones-architecture.html). Lettered references move responsibilities into a side column, leaving the three outgoing connections visible at document size.

![Webhook control-plane detail in blue ink with a component index](examples/webhook-control-plane/webhook-control-plane.png)

Figure 1. Webhook control plane. [Editable HTML](examples/webhook-control-plane/webhook-control-plane.html).

## Other visual explanations

The X counts are likes on the entire post. GitHub counts are repository stars. Both were checked on December 8, 2026.

| Style | Published example | Audience signal | What to study |
| --- | --- | --- | --- |
| Protocol sketch | [Maggie Appleton · The Block Protocol](https://x.com/Mappletons/status/1488131234089873408) | X 673 likes | Follow the same video block from the component palette through the protocol into two different app windows. |
| Color-matched analogy | [Annie · @anniebombanie_ · CSS Box Model](https://x.com/anniebombanie_/status/1485600904720101380) | X 13,466 likes | Four matching colors connect the CSS box model to a person, a coat, its outline and the space around them. |
| Isometric deployment | [Isoflow · Client · Server · Storage](https://github.com/markmanx/isoflow) | [GitHub 1,751 ★](https://github.com/markmanx/isoflow) | A shared floor tile groups the server and storage. The upload path runs across the grid from the client. |
| Spatial tensor model | [Brendan Bycroft · LLM Visualization](https://x.com/BrendanBycroft/status/1731042957149827140) · [interactive model](https://bbycroft.net/llm) · [repository](https://github.com/bbycroft/llm-viz) | X 6,223 likes / GitHub 5,613 ★ | Matrix tiles make repeated heads and layers visible at different scales. Zoom in to follow a calculation. |
| Six-panel comic | [Julia Evans · Containers vs VMs](https://x.com/b0rk/status/1237744128450072578) | X 2,560 likes | Two opening panels establish what each term means. The next panels compare memory, startup, security and what runs inside. |
| Chalkboard architecture | [Alex Xu / ByteByteGo · Twitter Architecture 2022](https://x.com/alexxubyte/status/1594008281340530688) | X 25,286 likes | The pink Timeline Mixer anchors the 2022 redraw. The client enters on the left and candidate services gather on the right. |
| Annotated specimen | [Nicolas P. Rougier · Anatomy of a figure](https://github.com/rougier/scientific-visualization-book/blob/master/figures/anatomy/anatomy.pdf) | [GitHub 11,758 ★](https://github.com/rougier/scientific-visualization-book) | Circles land directly on the ticks, legend and markers of a working plot. The reader learns each term in its original place. |
| Railroad grammar | [Tab Atkins Jr. · NUMBER](https://tabatkins.github.io/railroad-diagrams/docs/example.html#number) | [GitHub 1,770 ★](https://github.com/tabatkins/railroad-diagrams) | Trace a number such as `-1.5e+2` through the tracks. Branches express alternatives, and loops express repetition. |
| Aligned waveforms | [WaveDrom · Data / Request / Acknowledge](https://github.com/wavedrom/wavedrom/blob/trunk/test/signal-step4.json5) | [GitHub 3,536 ★](https://github.com/wavedrom/wavedrom) | Data, Request and Acknowledge share clock ticks. Read one column to compare their state at the same instant. |
| CPU flame graph | [Brendan Gregg · DTrace Flame Graph](https://github.com/brendangregg/FlameGraph/blob/master/example-dtrace.svg) | [GitHub 19,867 ★](https://github.com/brendangregg/FlameGraph) | Stack height shows call depth and frame width reflects its share of samples. Horizontal order carries no elapsed-time meaning. |

## A static study in three frames

Which key leaves a full LRU cache after a hit changes the recency order? In Figure 2 each frame keeps the three slots in the same place. Following A from the oldest position to the newest explains why B leaves when D arrives.

![Three successive states of a three-slot LRU cache](examples/lru-contact-sheet/lru-contact-sheet.png)

Figure 2. LRU recency after reading A, B, C, A and D. [Editable source](examples/lru-contact-sheet/lru-contact-sheet.html) · [LRU semantics](https://docs.python.org/3/library/functools.html#functools.lru_cache).

## Diagram-generating skills

| Skill | Published example | What to study |
| --- | --- | --- |
| [Anatomy](https://github.com/wheresryan22/anatomy) | [LRU bookcase](https://skills.wheresryan.sh/anatomy/collection/lru-cache) | Four books across the top make the capacity visible. Choosing another book changes the recency order and can evict the book at the far right. The reader can predict the next state and test it. |
| [System Atlas](https://github.com/inkboard/system-atlas) | [Map walkthrough](https://github.com/inkboard/system-atlas/blob/main/demo.gif) | Chapters add up to three structures at a time and play a flow through them. Readers can enter a structure to see its steps. The map and the accompanying system description come from the same data. |
| [Isogram](https://github.com/mtblck/isogram) | [Robot assembly and playground](https://getisogram.com/#playground) | A single scene can switch between pixel art, blueprint, glow and flat vector styles. Stepping through the assembly lets a reader choose a meaningful frame for static export. |
| [Archify](https://github.com/tt-a1i/archify) | [First HTTPS visit](https://archify.si/cases/explainer/tls-first-visit.html) | The sequence diagram groups the first visit by protocol phase. The surrounding text points back to the participants and explains the consequence of each exchange. |
| [baoyu-infographic](https://github.com/JimLiu/baoyu-skills/blob/main/skills/baoyu-infographic/SKILL.md) | [Style samples](https://github.com/JimLiu/baoyu-skills/tree/main/screenshots/infographic-styles) | Layout and illustration style are independent choices. Clay, folded paper and toy bricks suit editorial concept illustrations. The output is a raster image, so precise label edits require regeneration. |
