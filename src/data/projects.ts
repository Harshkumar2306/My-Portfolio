export type ProjectCategory =
  | 'AI & LLMs'
  | 'ML & Data'
  | 'Full-Stack & FinTech'
  | 'Real-Time & Systems';

export type ProjectVisualType =
  | 'axiom-llm-v2'
  | 'axiom-llm-v1'
  | 'offline-escrow'
  | 'bank-ledger'
  | 'survival-ml'
  | 'nmt-transformer'
  | 'voice-dag'
  | 'radar-scope'
  | 'webrtc-mesh'
  | 'vision-net'
  | 'spectral-map'
  | 'metro-graph';

export interface ProjectMetric {
  label: string;
  value: string;
  note?: string;
}

export interface ProjectPillar {
  title: string;
  subtitle?: string;
  detail: string;
  files?: string[];
}

export interface ProjectVisualDatum {
  label: string;
  value: string;
  numeric?: number;
}

export interface ProjectFileHighlight {
  path: string;
  purpose: string;
}

export interface ProjectCodeSnippet {
  filename: string;
  language?: string;
  caption?: string;
  code: string;
}

export interface ProjectExtraLink {
  label: string;
  url: string;
}

export interface ProjectData {
  id: string;
  index: number;
  repoName: string;
  title: string;
  fullTitle: string;
  tagline: string;
  category: ProjectCategory;
  status: string;
  accent: string;
  visualType: ProjectVisualType;
  shortDesc: string;
  summary: string;
  chips: string[];
  tech: string[];
  fullStack: string[];
  github: string;
  live: string | null;
  extraLinks: ProjectExtraLink[];
  deploymentTargets: string[];
  metrics: ProjectMetric[];
  architectureMermaid: string;
  chartTitle: string;
  visualDataPoints: ProjectVisualDatum[];
  pillars: ProjectPillar[];
  fileHighlights: ProjectFileHighlight[];
  apiHighlights: string[];
  codeSnippet: ProjectCodeSnippet | null;
  relatedId: string | null;
  extraDetails: string | null;
}

export const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'AI & LLMs',
  'ML & Data',
  'Full-Stack & FinTech',
  'Real-Time & Systems',
];

export const PROJECTS: ProjectData[] = [
  {
    "id": "axiom-v2",
    "index": 1,
    "repoName": "Axiom-V2",
    "title": "Axiom V2 (476M)",
    "fullTitle": "Axiom V2 \u2014 476M Foundation Model & Hybrid RAG Platform",
    "tagline": "From-Scratch 476M PyTorch Foundation Model with Distributed DDP Training, Hybrid FAISS+BM25 RAG & Live Web Search",
    "category": "AI & LLMs",
    "status": "Complete & Deployed",
    "accent": "#7C68C9",
    "visualType": "axiom-llm-v2",
    "shortDesc": "476M-parameter PyTorch LLM built from scratch with GQA, RoPE, SwiGLU, DDP pretraining, hybrid FAISS+BM25 RAG, live web search, and React UI.",
    "summary": "Axiom V2 is an end-to-end 476-million parameter (475,950,080 exact) autoregressive foundation model and full-stack AI assistant built from scratch in native PyTorch without HuggingFace Transformers model wrappers. Its 24-layer architecture combines 4:1 Grouped-Query Attention (16 query / 4 KV heads), complex Rotary Positional Embeddings (rope_theta=500000.0), SwiGLU feed-forward blocks (hidden_dim=2816), FP32-upcasted RMSNorm, and OpenAI cl100k_base tokenization (vocab_size=100,277) over a 2048-token context window. The training engine (train.py) supports multi-GPU DDP pretraining with model.no_sync() 32-step gradient accumulation, numpy.memmap streaming over a 4.5B-token corpus, atomic crash-safe checkpointing with pause.flag preemption recovery, and ChatML Supervised Fine-Tuning with 10% pretraining replay. For deployment, a FastAPI backend (app.py) serves SSE token streams grounded by a hybrid FAISS + BM25 Reciprocal Rank Fusion RAG engine (all-MiniLM-L6-v2) and async DuckDuckGo/Wikipedia deep web scraping, paired with a React 18 + Vite + Tailwind web interface.",
    "chips": [
      "476M Params",
      "4.5B Tokens",
      "GQA + RoPE + RAG"
    ],
    "tech": [
      "PyTorch",
      "GQA / RoPE",
      "FAISS RAG",
      "React 18"
    ],
    "fullStack": [
      "PyTorch >= 2.2",
      "FastAPI & Uvicorn",
      "FAISS & SentenceTransformers (all-MiniLM-L6-v2)",
      "tiktoken (cl100k_base)",
      "httpx, BeautifulSoup4 & ddgs",
      "React 18, Vite & Tailwind CSS",
      "Docker & Hugging Face Spaces",
      "Vercel"
    ],
    "github": "https://github.com/Harshkumar2306/Axiom-V2",
    "live": "https://axiom0-gamma.vercel.app",
    "extraLinks": [
      {
        "label": "Hugging Face Model",
        "url": "https://huggingface.co/harsh0o23/Axiom-V2-476M"
      }
    ],
    "deploymentTargets": [
      "Vercel (React 18 SPA via vercel.json)",
      "Hugging Face Spaces (Docker Python 3.12 on port 7860)",
      "Local / CLI (Apple MPS, CUDA, CPU)",
      "Distributed DDP Pretraining (torchrun on 2x NVIDIA T4 GPUs)"
    ],
    "metrics": [
      {
        "label": "Model Parameters",
        "note": "475,950,080 exact (373.3M non-embedding) across 24 layers, d_model=1024, vocab=100,277",
        "value": "476M"
      },
      {
        "label": "Pretraining Corpus",
        "note": "18.00 GB uint32 memmap binary; 35,000 optimizer steps at effective batch 64 on 2x T4",
        "value": "4.5B Tokens"
      },
      {
        "label": "Attention & Context",
        "note": "4:1 Grouped-Query Attention, rope_theta=500,000.0, SwiGLU hidden_dim=2816",
        "value": "16Q / 4KV @ 2048 ctx"
      },
      {
        "label": "FastAPI Endpoints",
        "note": "/chat (SSE), /rag/upload, /rag/documents (GET & DELETE), /health",
        "value": "5 Routes"
      }
    ],
    "architectureMermaid": "graph TD\n    UI[\"React 18 + Vite SPA (SSE Client)\"] -->|\"POST /chat (JSON)\"| API[\"FastAPI Server (app.py)\"]\n    UI -->|\"POST /rag/upload\"| RAG[\"Hybrid RAG Engine (FAISS + BM25 + RRF)\"]\n    API -->|\"web_search=true\"| WEB[\"Async Web Search (DDGS + Wiki + httpx Scrape)\"]\n    API -->|\"rag_search=true\"| RAG\n    WEB -->|\"SentenceTransformer Rerank\"| CTX[\"Grounded System Context + Citations\"]\n    RAG -->|\"Top-K RRF Chunks\"| CTX\n    CTX -->|\"ChatML Prompt\"| INF[\"KV-Cache Inference (generate.py)\"]\n    INF -->|\"24x Transformer Blocks (GQA + RoPE + SwiGLU)\"| CORE[\"AxiomV2 476M Core (PyTorch)\"]\n    INF -->|\"SSE Tokens + __AXIOM_SOURCES__\"| UI",
    "chartTitle": "PRETRAINING CORPUS MIX (4.5B TOKENS)",
    "visualDataPoints": [
      {
        "label": "Educational Web (FineWeb-Edu)",
        "numeric": 55,
        "value": "2.47B tokens (55%)"
      },
      {
        "label": "Code & Algorithms (Python/C++)",
        "numeric": 27,
        "value": "1.21B tokens (27%)"
      },
      {
        "label": "Factual Knowledge (Encyclopedic)",
        "numeric": 10,
        "value": "450M tokens (10%)"
      },
      {
        "label": "Scientific Preprints (arXiv)",
        "numeric": 5,
        "value": "225M tokens (5%)"
      },
      {
        "label": "Dialogue & Grammar",
        "numeric": 3,
        "value": "135M tokens (3%)"
      }
    ],
    "pillars": [
      {
        "detail": "Implemented directly in native PyTorch without HuggingFace Transformers wrappers. Uses 24 TransformerBlock layers with d_model=1024, vocab_size=100,277 (cl100k_base), max_seq_len=2048, 4:1 Grouped-Query Attention (16 query heads / 4 KV heads, head_dim=64), complex-exponential RoPE (rope_theta=500000.0) stored as a persistent=False buffer for device-agnostic checkpoint loading, SwiGLU FFN rounded to multiple_of=256 (hidden_dim=2816), FP32-upcasted RMSNorm (eps=1e-5) to prevent FP16 sum-of-squares overflow, and GPT-style scaled residual initialization (0.02 / sqrt(2 * n_layers)) on wo and w2 projections. In Attention, native SDPA enable_gqa is disabled in favor of manual repeat_interleave to avoid slow math fallbacks on T4 (SM 7.5) GPUs.",
        "files": [
          "Axiom Model/axiom_model/core/model.py",
          "Axiom Model/axiom_model/core/attention.py",
          "Axiom Model/axiom_model/core/ffn.py",
          "Axiom Model/axiom_model/configs/500M.yaml"
        ],
        "subtitle": "RoPE, 4:1 GQA, SwiGLU, FP32-Safe RMSNorm & Scaled Residual Init",
        "title": "From-Scratch 476M Transformer Core"
      },
      {
        "detail": "Unified CLI supporting pretrain, sft, eval, and benchmark subcommands. Pretraining streams monolithic uint32 binary shards via numpy.memmap (zero /dev/shm overhead), wraps 31 of 32 micro-batches in model.no_sync() to cut inter-GPU all-reduce overhead by 96%, enables non-reentrant gradient checkpointing (use_reentrant=False), and guards FP16 training with GradScaler and finite grad_norm trapping. CheckpointManager verifies free disk space (>=1.8 GB), writes atomically via .tmp + os.replace, and supports pause.flag spot-preemption recovery with modulo FastForwardSampler resumption. SFT supports ChatML prompt masking and MixedReplayDataloader (90% SFT / 10% pretraining replay), alongside CosineAnnealingWarmRestarts, cosine_warmup, and Warmup-Stable-Decay (WSD) schedulers.",
        "files": [
          "Axiom Model/train.py",
          "Axiom Model/axiom_model/training/trainer.py",
          "Axiom Model/axiom_model/training/dataloader.py",
          "Axiom Model/axiom_model/training/sft_dataloader.py",
          "Axiom Model/axiom_model/training/checkpoint.py",
          "Axiom Model/axiom_model/training/scheduler.py"
        ],
        "subtitle": "no_sync() DDP, Memmap Streaming, Atomic Checkpoints & Mixed Replay SFT",
        "title": "Fault-Tolerant Distributed Pretraining & SFT Engine"
      },
      {
        "detail": "Combines dense semantic search and sparse lexical matching for local documents: RecursiveTextSplitter (chunk_size=750, overlap=100) chunks PDFs (pypdf), Markdown, and code; all-MiniLM-L6-v2 embeds chunks into 384-d L2-normalized vectors stored in FAISS IndexFlatIP (with automatic PyTorch torch.mm fallback) alongside a pure-Python BM25Index (k1=1.5, b=0.75), fused via Reciprocal Rank Fusion (alpha=0.65, rrf_constant=60). WebSearchEngine queries DuckDuckGo (ddgs) via asyncio.to_thread with a Wikipedia API fallback, scrapes top URLs concurrently using httpx + BeautifulSoup, and semantically reranks candidate paragraphs with the SentenceTransformer encoder before injecting grounded bullet points.",
        "files": [
          "Axiom Model/rag_engine.py",
          "Axiom Model/app.py"
        ],
        "subtitle": "FAISS IndexFlatIP + Pure-Python BM25 + RRF & Async Web Scraper",
        "title": "Hybrid Vector-Lexical RAG & Live Web Search"
      },
      {
        "detail": "generate.py provides @torch.no_grad() autoregressive decoding with incremental KV caching, explicit idx_next.clone().detach() to avoid ASGI thread-local inference_mode tensor errors, prompt-exempt repetition penalty, Top-K / Top-P nucleus sampling, and a 5-part validation suite verifying KV vs. non-KV equivalence, RoPE position offsets, context boundaries, sampling, and speedup. run_eval.py implements AxiomLMEvalAdapter (loglikelihood, loglikelihood_rolling, generate_until) for EleutherAI lm-eval benchmarks (e.g., arc_easy, piqa, hellaswag).",
        "files": [
          "Axiom Model/generate.py",
          "Axiom Model/run_eval.py"
        ],
        "subtitle": "KV-Cache Streaming, Detached Tensors & EleutherAI lm-eval Adapter",
        "title": "Low-Latency Inference Engine & Evaluation Harness"
      },
      {
        "detail": "FastAPI serves SSE streams on /chat (emitting token chunks, __AXIOM_SOURCES__ citation JSON, and __AXIOM_SPEED__ tok/s telemetry) plus /rag/upload, /rag/documents, and /health endpoints, downloading best.pt from Hugging Face Hub if absent locally. The React 18 + Vite + Tailwind UI manages multi-chat persistence in localStorage, real-time AbortController stop-generation, syntax-highlighted CodeBlock components, clickable web/document citation cards, and a Knowledge Base sidebar drawer, configured for Docker HF Spaces (port 7860) and Vercel SPA rewrites.",
        "files": [
          "Axiom Model/app.py",
          "Axiom Model/Dockerfile",
          "Axiom Web/ui/src/App.jsx",
          "Axiom Web/ui/src/components/ChatInput.jsx",
          "Axiom Web/ui/src/components/ChatMessage.jsx",
          "vercel.json"
        ],
        "subtitle": "FastAPI SSE Streaming, Citation Cards & Docker/Vercel Deployment",
        "title": "Full-Stack React 18 Chat UI & Serving Layer"
      }
    ],
    "fileHighlights": [
      {
        "path": "Axiom Model/axiom_model/core/model.py",
        "purpose": "Defines AxiomV2, TransformerBlock, non-persistent RoPE buffer, gradient checkpointing, MFU estimator, and AdamW weight-decay parameter grouping."
      },
      {
        "path": "Axiom Model/axiom_model/core/attention.py",
        "purpose": "Implements complex RoPE precomputation/rotation and 4:1 Grouped-Query Attention with KV-cache concatenation and SDPA dispatch."
      },
      {
        "path": "Axiom Model/axiom_model/core/ffn.py",
        "purpose": "Implements FP32-upcasted RMSNorm and SwiGLU feed-forward blocks rounded to multiple_of=256."
      },
      {
        "path": "Axiom Model/train.py",
        "purpose": "Unified DDP training CLI orchestrating pretrain, ChatML SFT, validation eval, and throughput/MFU benchmarking."
      },
      {
        "path": "Axiom Model/rag_engine.py",
        "purpose": "Implements RecursiveTextSplitter, BM25Index, FAISSVectorStore, RRF hybrid retrieval, and async WebSearchEngine with semantic reranking."
      },
      {
        "path": "Axiom Model/generate.py",
        "purpose": "Provides KV-cached CLI/streaming autoregressive generation and the 5-test KV equivalence validation suite."
      },
      {
        "path": "Axiom Model/app.py",
        "purpose": "FastAPI inference server exposing SSE /chat, /rag/* document management, /health, and Hugging Face Hub weight auto-fetch."
      },
      {
        "path": "Axiom Web/ui/src/App.jsx",
        "purpose": "React 18 chat application handling SSE token/citation stream parsing, AbortController cancellation, RAG uploads, and localStorage state."
      }
    ],
    "apiHighlights": [
      "POST /chat \u2014 SSE token-by-token streaming with optional web_search & rag_search citation injection",
      "POST /rag/upload \u2014 Multipart PDF/TXT/MD/Code ingestion into FAISS + BM25 hybrid index",
      "GET & DELETE /rag/documents \u2014 Inspect or remove indexed documents from knowledge_base/",
      "GET /health \u2014 Reports active compute device (mps/cuda/cpu), vector backend, and chunk counts",
      "python train.py pretrain | sft | eval | benchmark \u2014 Unified DDP training, mixed-replay SFT, perplexity eval, and MFU benchmarking CLI",
      "python generate.py --checkpoint best.pt [--test] \u2014 KV-cache CLI generation and 5-part KV equivalence validation suite"
    ],
    "codeSnippet": {
      "caption": "Pre-norm TransformerBlock combining RMSNorm, 4:1 Grouped-Query Attention with RoPE/KV-cache, and SwiGLU FFN.",
      "code": "class TransformerBlock(nn.Module):\n    def __init__(self, dim: int, n_heads: int, n_kv_heads: int, multiple_of: int, norm_eps: float):\n        super().__init__()\n        self.n_heads = n_heads\n        self.dim = dim\n        self.attention = Attention(dim, n_heads, n_kv_heads)\n        self.feed_forward = SwiGLU(dim=dim, hidden_dim=4 * dim, multiple_of=multiple_of)\n        self.attention_norm = RMSNorm(dim, eps=norm_eps)\n        self.ffn_norm = RMSNorm(dim, eps=norm_eps)\n\n    def forward(self, x: torch.Tensor, freqs_cis: torch.Tensor, kv_cache=None, attn_mask: torch.Tensor = None):\n        attn_out, new_kv_cache = self.attention(self.attention_norm(x), freqs_cis, kv_cache, attn_mask=attn_mask)\n        h = x + attn_out\n        out = h + self.feed_forward(self.ffn_norm(h))\n        return out, new_kv_cache",
      "filename": "Axiom Model/axiom_model/core/model.py",
      "language": "python"
    },
    "relatedId": "axiom-v1",
    "extraDetails": "Exact parameter breakdown derived from AxiomV2 + 500M.yaml: 102,683,648 token embedding params + 24 x 11,274,240 transformer block params (270,581,760) + 1,024 final RMSNorm + 102,683,648 untied LM head = 475,950,080 total parameters (373,266,432 non-embedding). Note that 500M.yaml also contains an unused/planned Phase 5 DPO config section (lr=5e-6, beta=0.2, sft_weight=0.1, max_steps=45), while the implemented CLI subcommands in train.py are pretrain, sft, eval, and benchmark. The Git LFS checkpoint Axiom Model/best.pt is ~1.9 GB and automatically falls back to huggingface_hub download from HF_MODEL_REPO (default harsh0o23/Axiom-V2-476M) inside app.py."
  },
  {
    "id": "harshpay",
    "index": 2,
    "repoName": "Harsh-Pay-App",
    "title": "HarshPay",
    "fullTitle": "Harsh Pay",
    "tagline": "Offline-First Zero-Trust Digital Payment Mobile App",
    "category": "Full-Stack & FinTech",
    "status": "Active / Android APK",
    "accent": "#0D9488",
    "visualType": "offline-escrow",
    "shortDesc": "Flutter offline-first payment client executing QR & Bluetooth/Wi-Fi Direct transfers with Hive persistence and two-way cloud escrow sync.",
    "summary": "Harsh-Pay-App is the cross-platform Flutter mobile client of the Harsh Pay digital payment ecosystem, engineered to execute peer-to-peer transfers both online and completely offline. It pairs directly with Harsh-Bank\u2014the companion Next.js, MongoDB Atlas, and Clerk web dashboard and serverless escrow ledger hosted at https://harsh-bank.vercel.app\u2014via an App Sync ID provisioned on the web portal. Offline transfers run over optical QR handshakes (`mobile_scanner` + `qr_flutter`) or short-range radio (`nearby_connections` over BLE/Wi-Fi Direct) without mutating local balances; instead, both parties persist composite `UUID::receiverId::senderId` envelopes in a Hive local store and rely on a 3-second background polling engine to upload proofs to Harsh-Bank's Two-Way Escrow API for atomic settlement.",
    "chips": [
      "Offline P2P",
      "QR + Nearby",
      "Hive + Riverpod"
    ],
    "tech": [
      "Flutter",
      "Dart",
      "Hive",
      "Nearby P2P"
    ],
    "fullStack": [
      "Flutter",
      "Dart (^3.12.2)",
      "Hive (hive & hive_flutter)",
      "Dio",
      "GoRouter",
      "nearby_connections (BLE & Wi-Fi Direct)",
      "mobile_scanner (ML Kit) & qr_flutter",
      "connectivity_plus",
      "flutter_local_notifications",
      "flutter_animate",
      "Harsh-Bank API (Next.js / MongoDB Atlas / Clerk)"
    ],
    "github": "https://github.com/Harshkumar2306/Harsh-Pay-App",
    "live": null,
    "extraLinks": [
      {
        "label": "Android APK Release",
        "url": "https://github.com/Harshkumar2306/Harsh-Pay-App/releases"
      },
      {
        "label": "Cloud Ledger API",
        "url": "https://harsh-bank.vercel.app"
      }
    ],
    "deploymentTargets": [
      "Android APK (GitHub Releases, minSdk 24, targetSdk 34)",
      "iOS (Online & Offline QR modes; Radio Transfer gated via Platform.isIOS)",
      "Flutter Web (web/index.html scaffold)",
      "Vercel Cloud Backend Integration (https://harsh-bank.vercel.app/api)"
    ],
    "metrics": [
      {
        "label": "App Routes",
        "note": "Defined in GoRouter (lib/core/utils/app_router.dart)",
        "value": "7 routes"
      },
      {
        "label": "Escrow Sync Polling",
        "note": "2s connectivity debounce + 3s periodic Timer (home_screen.dart)",
        "value": "3s poll / 2s debounce"
      },
      {
        "label": "QR Claim Validation",
        "note": "6 security checks + 24h TTL in _processSuccessPayload",
        "value": "6 checks (24h TTL)"
      },
      {
        "label": "Cloud API Endpoints",
        "note": "POST routes consumed via Dio in lib/core/network/api_client.dart",
        "value": "4 POST routes"
      }
    ],
    "architectureMermaid": "graph TD\n    Sync[\"AppSyncScreen (/sync)\"] -->|\"appSyncId lookup\"| API[\"Harsh Bank API (harsh-bank.vercel.app/api)\"]\n    Home[\"HomeScreen & Nav (/home)\"] -->|\"Reads & listens\"| Hive[\"Hive Local Vault (wallet, transactions, notifications)\"]\n    Home -->|\"3s poll & 2s debounce\"| Client[\"Dio ApiClient (15s timeout)\"]\n    Client -->|\"/api/sync/wallet & /api/sync/transactions\"| API\n    Client -->|\"/api/pay/online & /api/wallet/transfer-offline\"| API\n    QR[\"QRScannerScreen & ReceiveMoneyScreen\"] -->|\"harshpay://offline & success QR\"| Hive\n    Radio[\"RadioTransferScreen & NearbyTransferService\"] -->|\"Nearby P2P_STAR (BLE & Wi-Fi Direct)\"| Hive\n    API -->|\"Escrow settlement & auth\"| Cloud[\"Harsh-Bank (Next.js, MongoDB Atlas, Clerk)\"]",
    "chartTitle": "ARCHITECTURE COMPONENT BREAKDOWN",
    "visualDataPoints": [
      {
        "label": "Android Manifest Permissions",
        "numeric": 13,
        "value": "13 perms"
      },
      {
        "label": "GoRouter Navigation Routes",
        "numeric": 7,
        "value": "7 routes"
      },
      {
        "label": "QR Offline Security Checks",
        "numeric": 6,
        "value": "6 checks"
      },
      {
        "label": "Harsh-Bank API Endpoints",
        "numeric": 4,
        "value": "4 routes"
      },
      {
        "label": "Hive Local Storage Boxes",
        "numeric": 3,
        "value": "3 boxes"
      }
    ],
    "pillars": [
      {
        "detail": "Offline transfers never mutate local syncedBalance optimistically. Both QR (QRScannerScreen) and Radio (NearbyTransferService) debits encode a composite identifier (`UUID::receiverId::senderId`) and store `OfflineTransaction` records with `isSynced: false` in Hive. When claiming an offline QR proof (`harshpay://success?data=...`), `_processSuccessPayload` enforces six client-side checks: intended `receiverId == wallet.clerkId`, anti-self-pay (`senderId != wallet.clerkId`), non-empty `txId`, positive amount, a 24-hour timestamp TTL, and duplicate `txId` rejection in Hive. Actual balance settlement happens only after both parties upload matching envelopes to `/api/sync/transactions` on the Harsh-Bank backend.",
        "files": [
          "lib/features/payments/presentation/qr_scanner_screen.dart",
          "lib/features/payments/services/nearby_service.dart",
          "lib/features/home/presentation/home_screen.dart"
        ],
        "subtitle": "Match-and-settle cryptographic envelopes prevent offline double-spending",
        "title": "Zero-Trust Two-Way Escrow Protocol"
      },
      {
        "detail": "Offline payments operate over two hardware channels. The optical channel pairs `qr_flutter` (`harshpay://offline?data=` for fixed or open-amount requests, and `harshpay://success?data=` for sender-issued claim proofs) with `mobile_scanner` backed by Google ML Kit barcode dependencies and ProGuard keep rules. The radio channel uses `nearby_connections` (`Strategy.P2P_STAR`, `serviceId: 'harshpay'`, advertising `'${wallet.name}::${wallet.clerkId}'`) over BLE and Wi-Fi Direct on Android, verifying GPS service status and 6 runtime location/Bluetooth/Wi-Fi permissions, while gracefully gating iOS (`Platform.isIOS`) with an informative fallback screen.",
        "files": [
          "lib/features/payments/presentation/qr_scanner_screen.dart",
          "lib/features/payments/presentation/receive_money_screen.dart",
          "lib/features/payments/presentation/radio_transfer_screen.dart",
          "lib/features/payments/services/nearby_service.dart",
          "android/app/src/main/AndroidManifest.xml",
          "android/app/proguard-rules.pro"
        ],
        "subtitle": "Optical ML Kit QR handshakes and Android Nearby Connections P2P_STAR radio",
        "title": "Dual-Channel Offline Transport (QR & Radio)"
      },
      {
        "detail": "`HiveSetup` initializes three typed boxes (`walletBox`, `transactionsBox`, `notificationsBox`) with custom binary `TypeAdapter` implementations (`OfflineWalletAdapter`, `OfflineTransactionAdapter`, `NotificationEntityAdapter`) and self-healing recovery that deletes and reopens corrupted boxes on schema mismatch. Transactions are keyed by `txId` for idempotent deduplication during `mergeCloudTransactions`. `OfflineWallet` partitions funds into `syncedBalance` (Main Cloud) and `lockedOfflineBalance` (Offline Vault), with `ManageVaultSheet` moving funds between them online via `POST /api/wallet/transfer-offline`.",
        "files": [
          "lib/core/db/hive_setup.dart",
          "lib/core/db/models/offline_wallet.dart",
          "lib/core/db/models/offline_transaction.dart",
          "lib/domain/entities/notification_entity.dart",
          "lib/features/home/presentation/manage_vault_sheet.dart"
        ],
        "subtitle": "Self-healing Hive boxes and Main Cloud vs. Offline Vault balance partitioning",
        "title": "Local-First Hive Storage & Vault Partitioning"
      },
      {
        "detail": "`_HomeTabState` subscribes to `connectivity_plus` network transitions, waiting 2 seconds for DNS and routing to stabilize before triggering `_autoSync`, and runs a 3-second periodic `Timer` guarded by an `_isSyncing` re-entrancy flag. `_autoSync` first uploads unsynced local transactions to `/api/sync/transactions`, marks `SUCCESS` or `ALREADY_PROCESSED` items as `isSynced = true`, and then pulls authoritative `syncedBalance`, `lockedOfflineBalance`, and the latest cloud history via `/api/sync/wallet`. In `QRScannerScreen._executeTransfer`, online QR payments call `/api/pay/online` and automatically fall back to `_executeOfflineTransfer` if the network drops mid-request (`result == null`).",
        "files": [
          "lib/features/home/presentation/home_screen.dart",
          "lib/core/network/api_client.dart",
          "lib/features/payments/presentation/online_send_money_screen.dart",
          "lib/features/payments/presentation/qr_scanner_screen.dart"
        ],
        "subtitle": "Debounced connectivity recovery, 3s polling, and automatic online-to-offline fallback",
        "title": "Resilient Background Sync & Hybrid Fallback"
      },
      {
        "detail": "`Harsh-Pay-App` is the mobile edge client in a two-repository architecture paired with `Harsh-Bank` (a Next.js, MongoDB Atlas, and Clerk web portal + serverless API hosted at `https://harsh-bank.vercel.app`). Users authenticate via Clerk on the Harsh-Bank web dashboard, obtain their `appSyncId` from the Security Profile, and link the mobile app in `AppSyncScreen`. Both clients share a dark `#020817`/`#0F172A`/`#10B981` emerald-and-amber visual system implemented in Flutter with `BackdropFilter` glassmorphism (`GlassContainer`), `flutter_animate`, `HapticFeedback`, and native `flutter_local_notifications` persisted into Hive.",
        "files": [
          "lib/features/sync/screens/app_sync_screen.dart",
          "lib/core/theme/app_colors.dart",
          "lib/core/theme/app_theme.dart",
          "lib/presentation/widgets/glass_container.dart",
          "lib/core/services/notification_service.dart"
        ],
        "subtitle": "Mobile edge client paired via appSyncId to the Harsh-Bank Next.js/MongoDB ledger",
        "title": "Harsh-Bank Integration & Dark Glassmorphic UX"
      }
    ],
    "fileHighlights": [
      {
        "path": "lib/main.dart",
        "purpose": "Initializes HiveSetup, NotificationService, and launches MaterialApp.router with AppTheme.darkTheme and GoRouter."
      },
      {
        "path": "lib/core/utils/app_router.dart",
        "purpose": "Defines the 7 GoRouter routes (/sync, /notifications, /home, /scan-qr, /receive-money, /send-money-online, /radio) and dark error fallback."
      },
      {
        "path": "lib/core/network/api_client.dart",
        "purpose": "Dio HTTP client (15s timeouts) integrating Harsh-Pay-App with Harsh-Bank's 4 REST endpoints on harsh-bank.vercel.app/api."
      },
      {
        "path": "lib/core/db/hive_setup.dart",
        "purpose": "Registers Hive TypeAdapters, opens self-healing local boxes, and provides idempotent cloud transaction merging."
      },
      {
        "path": "lib/features/home/presentation/home_screen.dart",
        "purpose": "Hosts the 4-tab navigation shell, connectivity listener, 3-second escrow polling engine, online/offline balance card switching, and Payments Hub."
      },
      {
        "path": "lib/features/payments/presentation/qr_scanner_screen.dart",
        "purpose": "Implements mobile_scanner QR parsing, hybrid online/offline transfer execution, 6-step claim validation, and QR proof generation."
      },
      {
        "path": "lib/features/payments/services/nearby_service.dart",
        "purpose": "Wraps Google Nearby Connections (Strategy.P2P_STAR) for Android BLE/Wi-Fi Direct advertising, discovery, and byte-payload transfers."
      },
      {
        "path": "lib/features/home/presentation/manage_vault_sheet.dart",
        "purpose": "Glassmorphic bottom sheet for transferring funds between syncedBalance (Main Cloud) and lockedOfflineBalance (Offline Vault)."
      }
    ],
    "apiHighlights": [
      "POST https://harsh-bank.vercel.app/api/sync/wallet \u2014 Fetches user profile, syncedBalance, lockedOfflineBalance, and recent cloud transactions via appSyncId",
      "POST https://harsh-bank.vercel.app/api/sync/transactions \u2014 Uploads pending offline transaction envelopes (UUID::receiverId::senderId) for Two-Way Escrow verification and settlement",
      "POST https://harsh-bank.vercel.app/api/pay/online \u2014 Executes instant online payments by receiverClerkId or receiverEmail with automatic offline fallback on network drop",
      "POST https://harsh-bank.vercel.app/api/wallet/transfer-offline \u2014 Moves funds between Main Cloud (syncedBalance) and Offline Vault (lockedOfflineBalance) via direction to_offline or to_online",
      "harshpay://offline?data=... and harshpay://success?data=... \u2014 Custom QR URI schemes encoding JSON payment requests and offline claim proofs"
    ],
    "codeSnippet": {
      "caption": "Zero-Trust Two-Way Escrow debit encoding and local Hive persistence before beaming over Nearby Connections radio.",
      "code": "    // TWO-WAY ESCROW: Do NOT deduct locally!\n    final txId = const Uuid().v4();\n    final senderId = wallet.clerkId;\n    final now = DateTime.now().millisecondsSinceEpoch;\n    final encodedTxId = '$txId::$receiverId::$senderId';\n\n    // 2. Save offline transaction\n    final tx = OfflineTransaction(\n      txId: encodedTxId,\n      type: 'debit',\n      amount: amount,\n      title: 'Radio transfer to $targetName',\n      timestamp: now,\n      isSynced: false,\n    );\n    await HiveSetup.saveTransaction(tx);",
      "filename": "lib/features/payments/services/nearby_service.dart",
      "language": "dart"
    },
    "relatedId": "harsh-bank",
    "extraDetails": "Dart SDK constraint is ^3.12.2 (app version 1.0.0+1). Android build configuration (android/app/build.gradle.kts) targets SDK 34 with minSdk 24, Java 17, core library desugaring (2.0.4), R8/ProGuard minification for ML Kit barcode classes, and 13 manifest permissions covering camera, location, Bluetooth, nearby Wi-Fi devices, and notifications. iOS Info.plist declares _harshpay._tcp Bonjour services alongside Camera, Bluetooth, Local Network, and Location usage descriptions. While Harsh-Bank handles Clerk authentication, webhook-based MongoDB wallet provisioning, the web dashboard, and the server-side Two-Way Escrow ledger, Harsh-Pay-App handles offline P2P transport, local Hive caching, and background synchronization against https://harsh-bank.vercel.app/api."
  },
  {
    "id": "harsh-bank",
    "index": 3,
    "repoName": "Harsh-Bank",
    "title": "Harsh Bank",
    "fullTitle": "Harsh Bank \u2014 Cloud Ledger & Zero-Trust Escrow API",
    "tagline": "The centralized Next.js cloud ledger, web command portal, and two-way escrow settlement engine for the Harsh Pay ecosystem.",
    "category": "Full-Stack & FinTech",
    "status": "Production / Live",
    "accent": "#2563EB",
    "visualType": "bank-ledger",
    "shortDesc": "Next.js 16 & MongoDB cloud ledger powering Harsh Pay with two-way zero-trust offline escrow, online UPI APIs, and Clerk-secured web banking.",
    "summary": "Harsh-Bank is the centralized Next.js 16 and MongoDB Atlas cloud ledger, Clerk-authenticated web dashboard, and serverless settlement API behind the Harsh Pay payment network. While the companion Flutter mobile app (Harsh-Pay-App) handles offline-first local storage in Hive and peer-to-peer optical QR or Nearby Connections radio handshakes, Harsh-Bank acts as the authoritative source of truth for account balances, virtual debit cards, online transfers, and offline-to-online reconciliation. Mobile devices bind to the cloud ledger using their Clerk ID as an App Sync ID via POST /api/sync/wallet, partition funds between cloud and offline vaults via POST /api/wallet/transfer-offline, execute instant online transfers via POST /api/pay/online, and upload offline cryptographic envelopes (uuid::receiverId::senderId) to POST /api/sync/transactions, where a two-way zero-trust escrow engine verifies counterparty amount, sender, receiver, and a 24-hour timestamp window before atomically settling balances.",
    "chips": [
      "Next.js 16",
      "Escrow API",
      "MongoDB Atlas"
    ],
    "tech": [
      "Next.js 16",
      "TypeScript",
      "MongoDB",
      "Clerk"
    ],
    "fullStack": [
      "Next.js 16.2.9",
      "React 19.2.4",
      "TypeScript 5",
      "MongoDB & Mongoose 9.7.1",
      "Clerk Auth (@clerk/nextjs 7.5.7)",
      "Tailwind CSS v4",
      "Framer Motion 12.40.0",
      "Recharts 3.8.1",
      "Lucide React 1.21.0"
    ],
    "github": "https://github.com/Harshkumar2306/Harsh-Bank",
    "live": "https://harsh-bank.vercel.app",
    "extraLinks": [
      {
        "label": "Mobile App APK",
        "url": "https://github.com/Harshkumar2306/Harsh-Pay-App/releases/latest/download/app-release.apk"
      }
    ],
    "deploymentTargets": [
      "Vercel",
      "MongoDB Atlas",
      "Local/CLI"
    ],
    "metrics": [
      {
        "label": "API Route Handlers",
        "note": "POST /api/sync/wallet, /api/sync/transactions, /api/pay/online, /api/wallet/transfer-offline, and GET /api/wipe",
        "value": "5 Endpoints"
      },
      {
        "label": "Escrow Time Window",
        "note": "Maximum timestamp delta (86,400,000 ms) allowed between sender and receiver offline proofs in /api/sync/transactions",
        "value": "24 Hours"
      },
      {
        "label": "Mongoose Data Models",
        "note": "User, Wallet (dual cloud + offline vault balances), and Transaction (PENDING/SUCCESS/FAILED)",
        "value": "3 Schemas"
      },
      {
        "label": "Genesis Wallet Seed",
        "note": "Starting syncedBalance (INR) and unique 4123-prefixed virtual card auto-provisioned in syncUserAndGetWallet",
        "value": "\u20b910,000"
      }
    ],
    "architectureMermaid": "graph TD\n    Clerk[\"Clerk Auth and Middleware\"] --> WebUI[\"Web Dashboard (DashboardUI)\"]\n    WebUI --> Actions[\"Server Actions (syncUserAndGetWallet)\"]\n    Actions --> Mongo[(\"MongoDB Atlas (User, Wallet, Transaction)\")]\n    Mobile[\"Harsh Pay Flutter App (Hive Vault)\"] -->|\"Pair via appSyncId\"| SyncWallet[\"POST /api/sync/wallet\"]\n    Mobile -->|\"Upload Offline Proofs\"| SyncTx[\"POST /api/sync/transactions\"]\n    Mobile -->|\"Instant Online Pay\"| PayOnline[\"POST /api/pay/online\"]\n    Mobile -->|\"Allocate Offline Funds\"| VaultTransfer[\"POST /api/wallet/transfer-offline\"]\n    SyncWallet --> Mongo\n    SyncTx -->|\"Match and Settle Escrow\"| Mongo\n    PayOnline --> Mongo\n    VaultTransfer --> Mongo",
    "chartTitle": "API & LEDGER ARCHITECTURE SURFACE",
    "visualDataPoints": [
      {
        "label": "API Route Handlers",
        "numeric": 5,
        "value": "5 routes"
      },
      {
        "label": "Mongoose Schemas",
        "numeric": 3,
        "value": "3 models"
      },
      {
        "label": "Wallet Sync History Cap",
        "numeric": 50,
        "value": "50 txns/sync"
      },
      {
        "label": "Dashboard Auto-Refresh",
        "numeric": 5,
        "value": "5s interval"
      },
      {
        "label": "Escrow Verification TTL",
        "numeric": 24,
        "value": "24h window"
      }
    ],
    "pillars": [
      {
        "detail": "Because offline phones cannot be trusted to unilaterally finalize balances, /api/sync/transactions implements an asymmetric two-way escrow state machine. Offline transactions carry composite clientTxId payloads formatted as uuid::receiverId::senderId, stored under tx.id for the sender debit and ${tx.id}_rx for the receiver credit to enforce per-party idempotency. If only one party has synced, the transaction is staged as PENDING and returns WAITING_FOR_RECEIVER or WAITING_FOR_SENDER without mutating balances. Once the counterparty uploads its matching proof, the server verifies exact amount equality, senderId/receiverId consistency (including encodedSenderId === clerkId on debit), and a strict < 24-hour (86,400,000 ms) timestamp difference before atomically deducting lockedOfflineBalance from the sender and crediting syncedBalance on the receiver. Any mismatch marks both records FAILED with a security audit title.",
        "files": [
          "src/app/api/sync/transactions/route.ts",
          "src/models/Transaction.ts"
        ],
        "subtitle": "Asymmetric Dual-Proof Reconciliation",
        "title": "Zero-Trust Two-Way Escrow Settlement Engine"
      },
      {
        "detail": "Each user owns a single Wallet document (default currency INR) split into two distinct balance buckets: syncedBalance for online cloud funds and lockedOfflineBalance for offline vault liquidity. POST /api/wallet/transfer-offline atomically shifts funds between these partitions via to_offline and to_online directions after validating sufficient balance. POST /api/sync/wallet authenticates requests by appSyncId (the user's clerkId) and returns both balances alongside the newest 50 transactions sorted descending by timestamp, keeping the Harsh-Pay-App local Hive database synchronized with the authoritative cloud ledger.",
        "files": [
          "src/models/Wallet.ts",
          "src/app/api/wallet/transfer-offline/route.ts",
          "src/app/api/sync/wallet/route.ts"
        ],
        "subtitle": "Cloud-to-Offline Liquidity Partitioning",
        "title": "Dual-Balance Wallet & Vault Allocation APIs"
      },
      {
        "detail": "For connected payments, POST /api/pay/online resolves recipients by receiverClerkId or receiverEmail, guards against self-transfers and insufficient syncedBalance, updates both wallets, and writes paired SUCCESS transactions (ONLINE_<timestamp> and _rx). On the web portal, src/lib/actions.ts provides Server Actions (syncUserAndGetWallet, depositFunds, transferFundsOnline) that auto-provision new Clerk users into MongoDB (and wipe stale records if an email re-registers under a new clerkId), generate collision-checked 4123-prefixed 16-digit virtual debit card numbers, and seed a 10,000 INR Genesis transaction. src/lib/mongoose.ts caches the Mongoose connection in global.mongoose with bufferCommands: false for serverless reuse.",
        "files": [
          "src/app/api/pay/online/route.ts",
          "src/lib/actions.ts",
          "src/lib/mongoose.ts",
          "src/models/User.ts"
        ],
        "subtitle": "Direct Cloud Transfers & Serverless Persistence",
        "title": "Real-Time Online Payments & Clerk-Backed Provisioning"
      },
      {
        "detail": "Harsh-Bank serves as the centralized cloud source of truth, web banking dashboard, and settlement API, whereas Harsh-Pay-App is the companion Flutter mobile client running an offline-first Hive vault with QR (mobile_scanner) and Wi-Fi Direct/BLE (nearby_connections) P2P transfers. Integration is anchored by Clerk's clerkId (exposed in DashboardUI's Security Profile modal as the App Sync ID), which binds the mobile app via /api/sync/wallet and authorizes subsequent /api/sync/transactions, /api/pay/online, and /api/wallet/transfer-offline calls. src/middleware.ts enforces Clerk auth.protect() on private routes while keeping mobile API endpoints reachable, and DashboardUI.tsx refreshes server state every 5 seconds with a Recharts AreaChart of cumulative ledger balance and a direct Android APK download link to Harsh-Pay-App.",
        "files": [
          "src/middleware.ts",
          "src/components/DashboardUI.tsx",
          "src/app/page.tsx",
          "src/app/layout.tsx"
        ],
        "subtitle": "Web Ledger vs. Flutter Mobile Client Integration",
        "title": "Harsh-Bank & Harsh-Pay-App Integration Architecture"
      }
    ],
    "fileHighlights": [
      {
        "path": "src/app/api/sync/transactions/route.ts",
        "purpose": "Two-way zero-trust escrow endpoint that stages pending offline proofs and settles matched sender/receiver pairs within 24 hours."
      },
      {
        "path": "src/app/api/sync/wallet/route.ts",
        "purpose": "Mobile sync endpoint returning user identity, syncedBalance, lockedOfflineBalance, and the 50 most recent transactions by appSyncId."
      },
      {
        "path": "src/app/api/pay/online/route.ts",
        "purpose": "Real-time online transfer API debiting the sender and crediting the receiver (by clerkId or email) with paired SUCCESS ledger entries."
      },
      {
        "path": "src/app/api/wallet/transfer-offline/route.ts",
        "purpose": "Moves funds between syncedBalance and lockedOfflineBalance (to_offline / to_online) for offline vault readiness."
      },
      {
        "path": "src/lib/actions.ts",
        "purpose": "Next.js Server Actions for Clerk-to-MongoDB provisioning, 10,000 INR Genesis wallet setup, virtual deposits, and online web transfers."
      },
      {
        "path": "src/models/Wallet.ts",
        "purpose": "Mongoose schema storing syncedBalance, lockedOfflineBalance, virtual cardNumber/cardExpiry, and INR currency per user."
      },
      {
        "path": "src/models/Transaction.ts",
        "purpose": "Mongoose schema enforcing unique clientTxId keys, PENDING/SUCCESS/FAILED status tracking, and sender/receiver IDs."
      },
      {
        "path": "src/components/DashboardUI.tsx",
        "purpose": "Glassmorphic Next.js client dashboard featuring 5-second live polling, Recharts AreaChart, virtual card UI, and Security Profile App Sync ID reveal."
      }
    ],
    "apiHighlights": [
      "POST /api/sync/transactions \u2014 Two-way zero-trust escrow engine reconciling uuid::receiverId::senderId payloads against counterparty proofs (_rx) within a 24-hour window.",
      "POST /api/sync/wallet \u2014 Hydrates mobile clients via appSyncId (clerkId) with syncedBalance, lockedOfflineBalance, and the latest 50 transactions.",
      "POST /api/pay/online \u2014 Instant UPI-style P2P transfer by receiverClerkId or receiverEmail, updating both wallets and recording paired SUCCESS entries.",
      "POST /api/wallet/transfer-offline \u2014 Bidirectional liquidity allocator (to_offline / to_online) moving funds between syncedBalance and lockedOfflineBalance.",
      "GET /api/wipe \u2014 Development reset endpoint wiping transactions and restoring a 10,000 INR Genesis wallet with a new virtual card."
    ],
    "codeSnippet": {
      "caption": "Zero-trust parameter and 24-hour timestamp verification in the receiver escrow branch before settling matched offline transactions.",
      "code": "          const amountMatch = matchingDebit.amount === amount;\n          const senderMatch = !encodedSenderId || !matchingDebit.senderId || matchingDebit.senderId === encodedSenderId;\n          const receiverMatch = !intendedReceiverId || !matchingDebit.receiverId || matchingDebit.receiverId === clerkId;\n\n          // TIMESTAMP CHECK: Must be within 24 hours of each other\n          let timestampValid = true;\n          if (matchingDebit.timestamp && txTimestamp) {\n            const timeDiff = Math.abs(new Date(matchingDebit.timestamp).getTime() - txTimestamp.getTime());\n            timestampValid = timeDiff < 24 * 60 * 60 * 1000; // 24 hours\n          }",
      "filename": "src/app/api/sync/transactions/route.ts",
      "language": "typescript"
    },
    "relatedId": "harshpay",
    "extraDetails": "Note on README vs. disk implementation: README.md describes Next.js 14 and a /api/webhooks/clerk route, whereas package.json on disk specifies Next.js 16.2.9 and React 19.2.4, and Clerk-to-MongoDB user/wallet provisioning is implemented directly inside the syncUserAndGetWallet Server Action (src/lib/actions.ts) rather than an active webhook route file. Virtual debit cards generated in src/lib/actions.ts and src/app/api/wipe/route.ts use a 4123-prefixed 16-digit format with an expiry set 4 years ahead (12/<YY+4>) and uniqueness retry loop against MongoDB."
  },
  {
    "id": "loan-performance-intelligence-engine",
    "index": 4,
    "repoName": "Loan-Performance-Intelligence-Engine",
    "title": "LPIE \u2014 Loan Intelligence",
    "fullTitle": "Loan Performance Intelligence Engine (LPIE)",
    "tagline": "Zero-leakage ML control tower for loan data integrity, calibrated risk modeling, competing-risk survival, and governed RAG review.",
    "category": "ML & Data",
    "status": "Complete / FinTech AI",
    "accent": "#B45309",
    "visualType": "survival-ml",
    "shortDesc": "Institutional ML control tower for loan data quality, calibrated multi-horizon risk, competing-risk survival, stress testing, and RAG copilot.",
    "summary": "Loan Performance Intelligence Engine (LPIE) is an institutional, ML-first credit surveillance and risk intelligence platform built for the Intain Campus FinTech Challenge 2026 (AI Track). Rather than wrapping an LLM around predictions, it enforces a zero-leakage panel feature store and a 14-rule deterministic data-quality profiler (with MAD outliers, Cram\u00e9r's V, lift association rules, and numeric/categorical PSI drift) prior to training sigmoid-calibrated HistGradientBoosting, balanced RandomForest, and optional LightGBM models across 7 targets under strict chronological out-of-time validation\u2014paired with a 5-fold loan-disjoint ablation audit to separate panel-overlap memorization from cross-loan signal. Downstream modules compute Markov transition matrices, two-pass Kaplan-Meier / Aalen-Johansen competing-risk cumulative incidence curves (with Greenwood and Aalen-variance 95% CIs), a hybrid Isolation Forest + rule-breach 50-loan review queue, Monte Carlo macroeconomic stress scenarios, TreeSHAP local attributions, and counterfactual cures. A strictly advisory BM25 RAG Copilot with automated policy guardrails and negative-test rejection logging integrates into a self-contained, zero-CDN interactive HTML/SVG Control Tower dashboard and optional local HTTP API.",
    "chips": [
      "0.960 AUC",
      "7 ML Targets",
      "58/58 Tests"
    ],
    "tech": [
      "Python",
      "Survival ML",
      "Scikit-Learn",
      "RAG"
    ],
    "fullStack": [
      "Python 3.9+",
      "scikit-learn (HistGradientBoosting, RandomForest, IsolationForest, CalibratedClassifierCV)",
      "pandas & NumPy",
      "SciPy",
      "SHAP (TreeSHAP, optional) & LightGBM (optional)",
      "BM25 RAG & OpenAI/Groq-compatible LLM API (optional)",
      "Inline SVG / Vanilla JS Single-File Dashboard & ThreadingHTTPServer",
      "PyYAML & pytest"
    ],
    "github": "https://github.com/Harshkumar2306/Loan-Performance-Intelligence-Engine",
    "live": null,
    "extraLinks": [],
    "deploymentTargets": [
      "Local/CLI",
      "Self-Contained Offline HTML Dashboard",
      "Local HTTP Server (127.0.0.1:8050)"
    ],
    "metrics": [
      {
        "label": "Integrity & Drift Rules",
        "note": "Accounting rules + MAD outliers, Cram\u00e9r's V & numeric/categorical PSI",
        "value": "14 rules"
      },
      {
        "label": "Modeled Targets",
        "note": "5 calibrated binary horizons + 2 multiclass (next_state, exception_type)",
        "value": "7 targets"
      },
      {
        "label": "12m Default ROC-AUC (16k Demo)",
        "note": "Time-split HGB (ECE 0.024) vs 5-fold loan-disjoint ablation; 210k pack: 0.878 vs 0.694",
        "value": "0.960 / 0.653"
      },
      {
        "label": "Automated Test Suite",
        "note": "39 core mathematical/leakage invariant tests + 19 edge-case/E2E tests",
        "value": "58 passing tests"
      }
    ],
    "architectureMermaid": "graph LR\n  A[\"Raw CSV Pack & Servicer Updates\"] --> B[\"Schema Gate & Panel Feature Store (data.py)\"]\n  B --> C[\"14-Rule Profiler, MAD Outliers & PSI Drift (profiling.py)\"]\n  B --> D[\"Strict Time-Split & Leakage Gate\"]\n  D --> E[\"Calibrated HGB, RF & LightGBM Models (modeling.py)\"]\n  E --> F[\"Aalen-Johansen Survival & Markov Matrix (intelligence.py)\"]\n  E --> G[\"Isolation Forest & Rule Anomaly Queue\"]\n  E --> H[\"Monte Carlo Macro Stress Lab & TreeSHAP\"]\n  C --> G\n  G --> I[\"BM25 RAG & Policy-Gated Copilot (copilot.py)\"]\n  F --> J[\"Offline Control Tower & HTTP API (dashboard.py)\"]\n  H --> J\n  I --> J",
    "chartTitle": "MODEL ROC-AUC BY TARGET HORIZON",
    "visualDataPoints": [
      {
        "label": "3m Delinquency (HGB ROC-AUC)",
        "numeric": 0.708,
        "value": "0.708"
      },
      {
        "label": "6m Delinquency (HGB ROC-AUC)",
        "numeric": 0.785,
        "value": "0.785"
      },
      {
        "label": "Exception Required (HGB ROC-AUC)",
        "numeric": 0.854,
        "value": "0.854"
      },
      {
        "label": "12m Prepayment (HGB ROC-AUC)",
        "numeric": 0.919,
        "value": "0.919"
      },
      {
        "label": "12m Default (HGB ROC-AUC)",
        "numeric": 0.96,
        "value": "0.960"
      }
    ],
    "pillars": [
      {
        "detail": "Normalises column aliases and left-joins static origination attributes without overwriting monthly feeds. Computes 9 core and 5 rolling historical features (dpd_velocity, ever_dpd, paydown_rate, dpd_rolling_3m_max, dpd_rolling_6m_mean, delinquent_months_count, balance_paydown_3m, ltv_x_dpd, plus band midpoints) via engineer_panel() across combined train+test timelines to eliminate train/serve skew, guarded by assert_no_leakage(). Profiling runs 14 weighted accounting rules, MAD robust-z outliers (1.4826 * MAD > 5), Cram\u00e9r's V, lift-based association rules, numeric/categorical PSI drift, and servicer conflict reconciliation into a per-month batch KPI.",
        "files": [
          "src/lpi_engine/data.py",
          "src/lpi_engine/profiling.py"
        ],
        "subtitle": "Contemporaneous panel features, leakage hard gate & 14-rule data trust engine",
        "title": "Zero-Leakage Panel Feature Store & Profiling"
      },
      {
        "detail": "Partitions panel rows chronologically via strict reporting-month cutoff (time_split). Trains balanced RandomForest baselines against sigmoid-calibrated HistGradientBoostingClassifier (3-fold CV) and optional LightGBM across 5 binary targets plus multiclass RandomForest models for next_state and exception_type with majority-class baselines. Reports ROC-AUC, PR-AUC, Brier, ECE (global and by credit band/vintage/state), 400-resample bootstrap CIs, recall-at-fixed-precision operating points with best-F1 fallback, and a 5-fold MD5-hashed 70/30 loan-disjoint holdout ablation measuring panel memorization vs. cross-borrower signal.",
        "files": [
          "src/lpi_engine/modeling.py"
        ],
        "subtitle": "Time-split calibration, segment ECE & loan-disjoint ablation audit",
        "title": "Calibrated Multi-Horizon Risk Modeling & Honest Audit"
      },
      {
        "detail": "Computes empirical month-to-month Markov transition matrices (excluding right-censored final observations and pinning absorbing states after renormalization) alongside 24-month cohort projections. Implements two-pass Kaplan-Meier survival and Aalen-Johansen competing-risk Cumulative Incidence Functions (default vs. prepayment) with Greenwood and Aalen-variance 95% confidence bands. Combines Isolation Forest scores (0.55), data quality penalties (0.30), and breach counts (0.15) into a 50-loan review queue, and powers a cached macro stress simulator (Base, Adverse Credit, High Prepayment) with 1-at-a-time attribution, Credit x LTV sensitivity clusters, and 30x300 Monte Carlo bootstrap bounds.",
        "files": [
          "src/lpi_engine/intelligence.py"
        ],
        "subtitle": "Aalen-Johansen competing risks, hybrid anomaly queue & Monte Carlo stress lab",
        "title": "Actuarial Survival, Anomaly Intelligence & Stress Simulation"
      },
      {
        "detail": "Computes validation permutation importance (average-precision scoring) and per-record attributions via TreeSHAP (unwrapping Pipeline -> CalibratedClassifierCV and aggregating OHE back to raw features) with a model-perturbation fallback. Evaluates 5 vectorized counterfactual interventions (cure DPD, credit +40, LTV -10, rate -1 pp, 20% paydown, plus combined cure), conducts FP/FN segment-concentration error analysis, generates descriptive segment parity reports (FPR/FNR), and blends uncertainty via confidence = 0.7 * 2*|p - 0.5| + 0.3 * (quality / 100).",
        "files": [
          "src/lpi_engine/explainability.py"
        ],
        "subtitle": "TreeSHAP attributions, what-if counterfactuals & parity monitoring",
        "title": "Explainability, Counterfactual Remedies & Responsible AI"
      },
      {
        "detail": "Pairs a zero-dependency BM25 RAG KnowledgeIndex (k1=1.4, b=0.75 with exact-ID boosting over data_dictionary.md, FEATURE_DOC, and validation_rules.json) with deterministic output guardrails (verify_output_policy) requiring the 'RECOMMENDATION ONLY' prefix, banning autonomous/overconfident regex patterns, and verifying record citation grounding. Runs a negative-test harness (demonstrate_governance) logging both live/offline grounded notes and rejected ungrounded outputs to llm_audit_log.jsonl, served through a zero-CDN 8-stage single-file SVG dashboard (dashboard.html) and optional ThreadingHTTPServer API.",
        "files": [
          "src/lpi_engine/copilot.py",
          "src/lpi_engine/dashboard.py",
          "scripts/serve_dashboard.py",
          "src/lpi_engine/tracking.py"
        ],
        "subtitle": "BM25 RAG, policy interception & zero-CDN interactive dashboard",
        "title": "Governed Reviewer Copilot & Offline Control Tower"
      }
    ],
    "fileHighlights": [
      {
        "path": "scripts/run_pipeline.py",
        "purpose": "Main end-to-end orchestrator: ingestion, profiling, time-split, multi-horizon training, survival/stress simulation, explainability, copilot audit, dashboard HTML rendering, and JSONL/W&B run logging."
      },
      {
        "path": "src/lpi_engine/data.py",
        "purpose": "Schema validation, column alias normalization, train+test panel feature engineering (14 engineered features), band midpoint parsing, strict chronological splitting, and assert_no_leakage() gate."
      },
      {
        "path": "src/lpi_engine/profiling.py",
        "purpose": "14 deterministic accounting/integrity rules, MAD robust-z outlier detection, Cram\u00e9r's V, lift association rules, numeric/categorical PSI drift, servicer conflict checks, and monthly batch quality KPIs."
      },
      {
        "path": "src/lpi_engine/modeling.py",
        "purpose": "Calibrated HistGradientBoosting vs. RandomForest & optional LightGBM binary classifiers, multiclass next_state/exception_type models, ECE/segment calibration, bootstrap CIs, and loan-disjoint ablation."
      },
      {
        "path": "src/lpi_engine/intelligence.py",
        "purpose": "Markov transition matrix & 24m cohort projection, two-pass Kaplan-Meier & Aalen-Johansen competing-risk curves with Greenwood/Aalen CIs, hybrid Isolation Forest anomaly queue, and Monte Carlo scenario simulator."
      },
      {
        "path": "src/lpi_engine/explainability.py",
        "purpose": "Global permutation importance, TreeSHAP (with model perturbation fallback) local explanations, 5-intervention counterfactual cures, FP/FN error analysis, fairness parity table, and confidence blend."
      },
      {
        "path": "src/lpi_engine/copilot.py",
        "purpose": "Hybrid BM25 RAG KnowledgeIndex over dictionary/rules, deterministic policy verifier, Groq/OpenAI-compatible client with offline template fallback, negative-test governance harness, and JSONL audit log."
      },
      {
        "path": "src/lpi_engine/dashboard.py",
        "purpose": "Zero-CDN 1,614-line single-file interactive HTML/SVG/JS Control Tower rendering 8 guided workflow stages, hoverable charts, Loan 360 inspector, and client-side/live RAG Q&A workspace."
      }
    ],
    "apiHighlights": [
      "python3 scripts/make_demo_data.py --rows 16000 \u2014 Actuarial synthetic panel generator with intentional accounting & servicer defects",
      "python3 scripts/run_pipeline.py [--data-dir DIR] [--output-dir DIR] [--serve] [--no-browser] \u2014 End-to-end pipeline & dashboard generator",
      "python3 scripts/copilot_demo.py [--ask \"Why was loan L000747 escalated?\"] \u2014 Governed RAG Q&A and guardrail interception demo",
      "python3 scripts/run_experiments.py --config config/default.yaml --trials 8 \u2014 Hyperparameter search logged to experiments_log.jsonl",
      "GET /api/health & POST /api/copilot/ask \u2014 Local ThreadingHTTPServer (127.0.0.1:8050) for live RAG Copilot Q&A (scripts/serve_dashboard.py)"
    ],
    "codeSnippet": {
      "caption": "Two-pass Kaplan-Meier survival and Aalen-Johansen competing-risk cumulative incidence estimator with Greenwood variance increments.",
      "code": "    for t in range(1, horizon + 1):\n        n_at[t] = int((life.time >= t).sum())\n        d_def[t] = int(((life.time == t) & (life.event == \"default\")).sum())\n        d_pre[t] = int(((life.time == t) & (life.event == \"prepay\")).sum())\n        d_tot[t] = d_def[t] + d_pre[t]\n        c_at[t] = int(((life.time == t) & life.censored).sum())\n        s_before[t] = km_survival\n        if n_at[t] > 0:\n            km_survival *= (1 - d_tot[t] / n_at[t])\n            if n_at[t] > d_tot[t]:\n                km_var += d_tot[t] / (n_at[t] * (n_at[t] - d_tot[t]))  # Greenwood increment\n            cif_def[t] = cif_def[t - 1] + s_before[t] * d_def[t] / n_at[t]\n            cif_pre[t] = cif_pre[t - 1] + s_before[t] * d_pre[t] / n_at[t]",
      "filename": "src/lpi_engine/intelligence.py",
      "language": "python"
    },
    "relatedId": null,
    "extraDetails": "Built for the Intain Campus FinTech Challenge 2026 (AI Track). On the 16,000-row synthetic demo pack (1,142 loans, 24 reporting months, 2024-01-01 time-split cutoff, 26 features), Calibrated HGB achieves 0.960 ROC-AUC (0.844 PR-AUC, 0.018 Brier, 0.024 ECE) on next_12m_default_flag, 0.708 on next_3m_delinquency_flag, 0.785 on next_6m_delinquency_flag, 0.919 on next_12m_prepayment_flag, and 0.854 on exception_required, while 5-fold loan-disjoint ablation reports 0.653 [0.598-0.711] for default and 0.574 [0.528-0.637] for 3m delinquency (narrowing to 0.694 vs 0.878 on a 210k-row scale pack). Also includes JSONL run tracking (runs_log.jsonl) with optional Weights & Biases integration and a hyperparameter search runner (scripts/run_experiments.py)."
  },
  {
    "id": "translateme",
    "index": 5,
    "repoName": "TranslateMe",
    "title": "TranslateMe (113M)",
    "fullTitle": "TranslateMe \u2014 From-Scratch 113M Multilingual Seq2Seq Transformer",
    "tagline": "113.29M Pure-PyTorch Multilingual NMT Transformer Built & Trained From Scratch",
    "category": "AI & LLMs",
    "status": "Trained & Containerized",
    "accent": "#4F46E5",
    "visualType": "nmt-transformer",
    "shortDesc": "From-scratch 113.29M PyTorch Seq2Seq Transformer (RoPE, SwiGLU, RMSNorm, QK-Norm) translating across English, Hindi, Tamil & Telugu.",
    "summary": "TranslateMe is an end-to-end multilingual Neural Machine Translation (NMT) research and full-stack application built and trained completely from scratch in pure PyTorch, without pretrained translation weights or Hugging Face model classes. Supporting any-to-any translation across 12 directions among English, Hindi, Tamil, and Telugu, its active production model is an asymmetric 113.29M-parameter ModernSeq2SeqTransformer (8 Encoder layers, 4 Decoder layers, d_model=768, 12 heads, SwiGLU d_ff=2048) incorporating Pre-LN RMSNorm, Rotary Position Embeddings (RoPE), per-head QK-Norm, PyTorch fused SDPA, LayerScale, 3-way tied embeddings, and Gemma-2 style logit soft-capping.\n\nA custom 24,576-subword ByteLevel BPE tokenizer with Unicode NFC normalization and direction control tokens (<2en>, <2hi>, <2ta>, <2te>) pairs with a fault-tolerant, DDP-capable training engine featuring length-bucketed batching, logit Z-loss, atomic checkpointing, and deterministic mid-epoch pause/resume. The model is served through a FastAPI + SQLite backend with KV-cached beam search, Unicode script-contamination masking, PyMuPDF document translation, and a React 18 + TypeScript + Recharts web suite featuring a live cross-attention Deep Learning Laboratory.",
    "chips": [
      "113.29M Params",
      "4 Languages",
      "34.22 BLEU"
    ],
    "tech": [
      "PyTorch",
      "Seq2Seq",
      "RoPE/SwiGLU",
      "FastAPI"
    ],
    "fullStack": [
      "Python 3.12",
      "PyTorch 2.6",
      "FastAPI",
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Recharts",
      "SQLAlchemy",
      "SQLite",
      "HuggingFace Tokenizers (BPE)",
      "PyMuPDF",
      "SacreBLEU",
      "Docker"
    ],
    "github": "https://github.com/Harshkumar2306/TranslateMe",
    "live": null,
    "extraLinks": [],
    "deploymentTargets": [
      "Docker (Dockerfile & docker-compose.yml)",
      "Kaggle Dual Tesla T4 GPUs (PyTorch DDP)",
      "Local FastAPI + React SPA (Port 8000 / Apple Silicon MPS / CUDA / CPU)"
    ],
    "metrics": [
      {
        "label": "Active Model Parameters",
        "note": "113.29M asymmetric 8-Enc / 4-Dec stack (d_model=768, 12 heads, d_ff=2048)",
        "value": "113,292,800"
      },
      {
        "label": "Best Validation Loss",
        "note": "5 epochs / 137,500 optimizer steps; 432.3 MB FP32 checkpoint",
        "value": "1.0593"
      },
      {
        "label": "Shared BPE Vocabulary",
        "note": "ByteLevel BPE subwords trained from scratch across 4 scripts",
        "value": "24,576"
      },
      {
        "label": "Translation Coverage",
        "note": "Any-to-any EN/HI/TA/TE; peak 34.22 BLEU & 65.19 chrF (hi->en)",
        "value": "12 Directions"
      }
    ],
    "architectureMermaid": "graph LR\n    UI[\"React 18 + Vite SPA\"] -->|\"REST /api/*\"| API[\"FastAPI Router (routes.py)\"]\n    API -->|\"Translate & Attention\"| Engine[\"CustomMultilingualEngine\"]\n    API -->|\"TXT / PDF Parse\"| DocSvc[\"DocumentService (PyMuPDF)\"]\n    API -->|\"History & Stats\"| DB[(\"SQLite (SQLAlchemy)\")]\n    Engine -->|\"NFC + ByteLevel BPE\"| Tok[\"MultilingualSubwordTokenizer (24,576)\"]\n    Engine -->|\"KV-Cached Beam / Greedy\"| Model[\"ModernSeq2SeqTransformer (113.29M)\"]\n    Model -->|\"8 Layers\"| Enc[\"Pre-LN Encoder (RoPE + QK-Norm + SwiGLU)\"]\n    Model -->|\"4 Layers\"| Dec[\"Pre-LN Decoder (Cross-Attn + Soft-Cap 30.0)\"]",
    "chartTitle": "MULTILINGUAL EVALUATION (chrF++ SCORE)",
    "visualDataPoints": [
      {
        "label": "hi->en chrF++",
        "numeric": 65.19,
        "value": "65.19"
      },
      {
        "label": "ta->en chrF++",
        "numeric": 58.29,
        "value": "58.29"
      },
      {
        "label": "te->en chrF++",
        "numeric": 49.61,
        "value": "49.61"
      },
      {
        "label": "en->hi chrF++",
        "numeric": 47.08,
        "value": "47.08"
      },
      {
        "label": "hi->ta chrF++",
        "numeric": 45.02,
        "value": "45.02"
      },
      {
        "label": "te->ta chrF++",
        "numeric": 40.86,
        "value": "40.86"
      }
    ],
    "pillars": [
      {
        "detail": "Implemented completely from scratch in pure PyTorch without torch.nn.Transformer or HuggingFace model weights. The active production architecture (ModernSeq2SeqTransformer, modern_asymmetric_100m) uses an asymmetric 8-encoder / 4-decoder stack (d_model=768, 12 attention heads, d_k=64, d_ff=2048) totaling 113,292,800 parameters. Every block combines Pre-LN RMSNorm (float32 norm casting for AMP stability), LayerScale residual gating (gamma init=0.1), Rotary Position Embeddings (RoPE with dynamic buffer expansion), SwiGLU 3-matrix gated feed-forward networks, QK-Norm per head prior to PyTorch fused F.scaled_dot_product_attention (SDPA), 3-way tied embeddings (encoder, decoder, lm_head), depth-scaled residual weight initialization (1/sqrt(2*depth)), and Gemma-2 style logit soft-capping at 30.0.",
        "files": [
          "ml_lab/custom_transformer/modern_transformer.py",
          "ml_lab/custom_transformer/modern_attention.py",
          "ml_lab/custom_transformer/modern_layers.py",
          "ml_lab/custom_transformer/rms_norm.py",
          "ml_lab/custom_transformer/rope.py",
          "ml_lab/custom_transformer/swiglu.py"
        ],
        "subtitle": "Pre-LN RMSNorm, RoPE, SwiGLU, QK-Norm, LayerScale & Fused SDPA",
        "title": "From-Scratch 113.29M Modern PyTorch Transformer"
      },
      {
        "detail": "Autoregressive generation uses an O(L) KV-cache (decode_step_cached) that incrementally caches decoder self-attention keys/values with exact RoPE position offsets alongside static encoder memory cross-attention K/V projections. Both greedy_decode and batched beam_search_decode enforce length-normalized scoring (alpha=0.6), repetition penalty (1.15), no-repeat n-gram blocking (n=3), finished-sequence EOS clamping across batches, and script-level vocabulary masking (get_script_mask) that inspects Unicode codepoints (Devanagari U+0900-097F, Tamil U+0B80-0BFF, Telugu U+0C00-0C7F) to zero out foreign-script subwords and prevent cross-script contamination.",
        "files": [
          "ml_lab/custom_transformer/modern_transformer.py",
          "backend/app/services/custom_multilingual_service.py"
        ],
        "subtitle": "O(L) KV-Cache, Script Masking & N-Gram Anti-Hallucination",
        "title": "Production Inference & Decoding Engine"
      },
      {
        "detail": "Trained a shared 24,576-token ByteLevel BPE vocabulary from scratch with canonical Unicode NFC normalization and special direction control tokens (<2en>, <2hi>, <2ta>, <2te>). In the modern 12-direction pipeline, control tokens prefix the decoder target sequence while the source carries <bos> + tokens + <eos>. Parallel corpora are streamed from AI4Bharat Samanantar parquet shards and OPUS Tatoeba, cleaned for script purity (>=40% target script alpha ratio, length ratio <=3.0), clustered via English-pivot hashing to mine direct Indic-to-Indic pairs (hi<->ta, hi<->te, ta<->te), and partitioned at the cluster level so zero sentences leak across train/val/test splits.",
        "files": [
          "ml_lab/tokenizer/multilingual_tokenizer.py",
          "ml_lab/tokenizer/language_registry.py",
          "ml_lab/datasets/build_100m_dataset.py"
        ],
        "subtitle": "24,576-Vocab ByteLevel BPE & 12-Direction Script-Pure Clustering",
        "title": "Multilingual Tokenization & 12-Direction Data Pipeline"
      },
      {
        "detail": "Engineered for 9-12 hour cloud GPU sessions via BulletproofTrainer (resumable_trainer.py) and train_from_github.py (multi-GPU DDP with PreTokenizedNMTDataset int16 flat tensor caching and token-budget LengthBucketBatchSampler). Supports touch-file pause (pause.flag) and SIGINT/SIGTERM traps that atomically persist checkpoint_latest.pt (.tmp -> os.replace) containing model weights, AdamW moments (exempting 1D RMSNorm, LayerScale gamma, and bias parameters), AMP BF16/FP16 GradScaler state, CosineWarmupScheduler step, CPU/CUDA/Python/NumPy RNG states, and exact mid-epoch batch offset. Training uses label-smoothed cross-entropy (0.1) plus logit Z-loss (1e-4) and token-weighted validation loss.",
        "files": [
          "ml_lab/training/resumable_trainer.py",
          "ml_lab/kaggle/train_from_github.py"
        ],
        "subtitle": "Atomic Checkpoints, Touch-File Pause, Z-Loss & DDP Bucketing",
        "title": "Fault-Tolerant Resumable Multi-GPU Training"
      },
      {
        "detail": "FastAPI serves the compiled React 18 + TypeScript + Vite SPA on port 8000 with automatic hardware detection (CUDA, Apple Silicon MPS, or CPU) and SQLite persistence via SQLAlchemy. Features include text translation with Unicode script auto-detection, Web Speech API voice input/TTS output, PyMuPDF PDF/TXT document translation (10 MB / 50-paragraph limit), an Analytics dashboard, Model Specifications inspector, and a Deep Learning Laboratory displaying live decoder cross-attention heatmaps, downsampled checkpoint training curves (137,500 steps), and held-out 12-direction SacreBLEU/chrF evaluations.",
        "files": [
          "backend/app/main.py",
          "backend/app/api/routes.py",
          "backend/app/services/document_service.py",
          "backend/app/services/language_detector.py",
          "frontend/src/App.tsx",
          "frontend/src/pages/DeepLearningLabPage.tsx"
        ],
        "subtitle": "FastAPI, SQLite Telemetry, PyMuPDF Docs & Live Attention Lab",
        "title": "Full-Stack Inference API & Interactive DL Lab"
      }
    ],
    "fileHighlights": [
      {
        "path": "ml_lab/custom_transformer/modern_transformer.py",
        "purpose": "Defines ModernTransformerConfig (100m, asymmetric 113.29M, 125m, small) and ModernSeq2SeqTransformer with KV-cached greedy/beam decoding and soft-capping"
      },
      {
        "path": "ml_lab/custom_transformer/modern_attention.py",
        "purpose": "Implements Multi-Head Attention with per-head QK-Norm, RoPE offset rotation, KV caching, and PyTorch fused SDPA / FlashAttention-2"
      },
      {
        "path": "ml_lab/training/resumable_trainer.py",
        "purpose": "Implements BulletproofTrainer with CosineWarmupScheduler, LengthBucketBatchSampler, Z-loss, atomic checkpointing, and pause.flag / signal handling"
      },
      {
        "path": "ml_lab/tokenizer/multilingual_tokenizer.py",
        "purpose": "Trains and serializes the from-scratch ByteLevel BPE multilingual tokenizer with Unicode NFC normalization and <2lang> control tokens"
      },
      {
        "path": "ml_lab/kaggle/train_from_github.py",
        "purpose": "DDP multi-GPU training script with PreTokenizedNMTDataset int16 flat tensor caching and token-budget dynamic batching for Kaggle 2x T4 GPUs"
      },
      {
        "path": "backend/app/services/custom_multilingual_service.py",
        "purpose": "Loads PyTorch checkpoints/tokenizers on CUDA/MPS/CPU, builds per-language Unicode script masks, and executes translation + attention extraction"
      },
      {
        "path": "backend/app/api/routes.py",
        "purpose": "Exposes FastAPI endpoints for translation, live cross-attention heatmaps, document translation, SQLite history/analytics, and model/lab metadata"
      },
      {
        "path": "frontend/src/pages/DeepLearningLabPage.tsx",
        "purpose": "Renders architecture equations, interactive cross-attention heatmaps, checkpoint loss curves, and held-out 12-direction evaluation charts"
      }
    ],
    "apiHighlights": [
      "POST /api/translate \u2014 Translates text across en/hi/ta/te (or auto-detected source) with KV-cached greedy or beam search (k=1..5), returning alternatives and latency while persisting to SQLite",
      "POST /api/lab/attention \u2014 Extracts last-decoder-layer head-averaged cross-attention matrices and subword display tokens for live heatmaps",
      "GET /api/lab/info \u2014 Serves live checkpoint hyperparameters, downsampled training/validation loss curves, and held-out SacreBLEU/chrF evaluation benchmarks",
      "POST /api/document/translate \u2014 Parses .txt and .pdf uploads via PyMuPDF (10 MB / 50-paragraph guardrails) and translates paragraph-by-paragraph",
      "GET /api/model/info & GET /api/languages & POST /api/detect-language \u2014 Exposes runtime model specs, control-token-verified languages, and Unicode script detection",
      "GET /api/history, DELETE /api/history/{id}, GET /api/analytics \u2014 SQLite translation history CRUD and aggregated usage/latency telemetry",
      "python -m ml_lab.kaggle.train_from_github \u2014 Multi-GPU DDP Kaggle 2x T4 training CLI with pre-tokenized tensor caching and pause.flag resume"
    ],
    "codeSnippet": {
      "caption": "2D Rotary Position Embedding (RoPE) rotation applied to even/odd head dimensions in ml_lab/custom_transformer/rope.py",
      "code": "    # Split x into pairs of dimensions\n    x1 = x[..., 0::2]  # even indices\n    x2 = x[..., 1::2]  # odd indices\n\n    # Apply 2D rotation:\n    # [x1_rot] = [cos, -sin] [x1]\n    # [x2_rot]   [sin,  cos] [x2]\n    out1 = x1 * c - x2 * s\n    out2 = x1 * s + x2 * c\n\n    # Interleave back\n    out = torch.stack([out1, out2], dim=-1).flatten(-2)\n    return out",
      "filename": "ml_lab/custom_transformer/rope.py",
      "language": "python"
    },
    "relatedId": null,
    "extraDetails": "The repository documents two generations of custom PyTorch models trained strictly from random initialization: (1) a classical 27.97M Seq2SeqTransformer baseline (d_model=384, 6 heads, 6+6 layers, 8,192 BPE vocab) trained for 10 epochs on 183,314 pairs to 2.2957 val loss; and (2) the active production 113.29M asymmetric ModernSeq2SeqTransformer (8 Enc / 4 Dec, 24,576 BPE vocab, 432.3 MB FP32 checkpoint) trained 5 epochs / 137,500 steps to 1.0593 val loss, alongside a 111.72M balanced 6+6 blueprint (modern_100m). Held-out 12-direction evaluation (4 parallel test sentences per direction, 0% overlap, beam k=2) records 0% empty/repetition rates and chrF scores from 30.71 (ta->hi) up to 65.19 (hi->en; 34.22 BLEU). The repository includes a comprehensive pytest suite across tests/ (50 passed badge in README; verified unit tests cover RoPE, RMSNorm, SwiGLU, QK-Norm, SDPA/KV-cache parity, overfitting memorization, 3-way EOS clamping, DDP pause/resume, tokenizer roundtrips, document extraction, and FastAPI endpoints)."
  },
  {
    "id": "voice-ai-orchestrator",
    "index": 6,
    "repoName": "voice-ai-orchestrator",
    "title": "Voice AI Orchestrator",
    "fullTitle": "Voice AI Orchestrator",
    "tagline": "Multi-Tenant Agentic Voice AI Orchestrator with 5-Node Forensic LangGraph Pipeline & Real-Time WebRTC/WebSocket Telemetry",
    "category": "AI & LLMs",
    "status": "Production / Live",
    "accent": "#9333EA",
    "visualType": "voice-dag",
    "shortDesc": "Multi-tenant voice AI platform combining Vapi telephony, browser WebRTC, FastAPI WebSockets, and a 5-node LangGraph lead qualification pipeline.",
    "summary": "Voice AI Orchestrator (Vocalize AI / Krid AI) is a multi-tenant SaaS platform for automating outbound voice lead qualification, in-browser WebRTC call testing, and real-time forensic transcript evaluation. Its FastAPI backend dispatches concurrent outbound PSTN calls via Vapi with tenant-specific system prompts, ingests idempotent end-of-call webhooks, and executes a 5-node LangGraph DAG that isolates prospect speech from scripted AI prompts, scores emotional polarity and trajectory, calibrates confidence across four evidence factors (intent clarity, engagement depth, rubric alignment, and sentiment alignment), routes ambiguous or conflicting calls (<0.60 confidence, voicemails, or sentiment contradictions) through a Human-in-the-Loop gate, and broadcasts live updates over WebSockets to a React 19 + Tailwind CSS v4 studio.",
    "chips": [
      "5-Node DAG",
      "26 REST + WS",
      "Vapi + LangGraph"
    ],
    "tech": [
      "FastAPI",
      "LangGraph",
      "Vapi.ai",
      "React 19"
    ],
    "fullStack": [
      "Python 3.11+",
      "FastAPI",
      "LangGraph",
      "LangChain (OpenAI & Groq)",
      "MongoDB (Motor & Mongomock)",
      "Vapi Telephony & @vapi-ai/web WebRTC",
      "WebSockets",
      "React 19",
      "Vite 8",
      "Tailwind CSS v4",
      "PyJWT & Bcrypt",
      "Docker"
    ],
    "github": "https://github.com/Harshkumar2306/voice-ai-orchestrator",
    "live": "https://voice-ai-orchestrator.vercel.app",
    "extraLinks": [
      {
        "label": "Backend API",
        "url": "https://voice-ai-orchestrator.onrender.com"
      }
    ],
    "deploymentTargets": [
      "Vercel",
      "Render",
      "Docker",
      "Local/CLI"
    ],
    "metrics": [
      {
        "label": "LangGraph Pipeline",
        "note": "ingest_and_segment, sentiment_analysis, evaluate, confidence_check, state_update",
        "value": "5 Nodes"
      },
      {
        "label": "API & Streaming Routes",
        "note": "FastAPI REST + WebSocket hub in backend/main.py",
        "value": "26 REST + 1 WS"
      },
      {
        "label": "Calibrated Confidence Range",
        "note": "4-factor weighted score with <0.60 HITL gate",
        "value": "14% \u2013 97%"
      },
      {
        "label": "Outbound Dial Concurrency",
        "note": "Bounded by asyncio.Semaphore(5) + 4-tier LLM fallback",
        "value": "5 Concurrent Calls"
      }
    ],
    "architectureMermaid": "graph TD\n    UI[\"React 19 Studio (Vercel SPA)\"] -->|\"REST + JWT Bearer\"| API[\"FastAPI Router (Render Container)\"]\n    UI <-->|\"WebRTC Audio (@vapi-ai/web)\"| VAPI[\"Vapi Telephony Engine\"]\n    UI <-->|\"WS /api/ws/leads\"| WSHUB[\"ConnectionManager WebSocket Hub\"]\n    API -->|\"Semaphore(5) Outbound Dial\"| VAPI\n    VAPI -->|\"POST /api/webhooks/vapi\"| API\n    API -->|\"BackgroundTasks\"| LG[\"5-Node LangGraph DAG (agent.py)\"]\n    LG -->|\"Node 1-3: Segment, Sentiment, Score\"| LLM[\"OpenAI / Groq / Calibrated Heuristic\"]\n    LG -->|\"Node 4: Confidence < 0.60 or Conflict\"| HITL[\"Human-in-the-Loop Gate (NEEDS_REVIEW)\"]\n    LG -->|\"Node 5: Atomic Persist & Broadcast\"| DB[\"MongoDB Atlas / Mongomock Fallback\"]\n    DB -->|\"Emit lead_updated\"| WSHUB",
    "chartTitle": "CONFIDENCE SCORE CALIBRATION WEIGHTS (%)",
    "visualDataPoints": [
      {
        "label": "Intent Clarity Weight",
        "numeric": 40,
        "value": "40%"
      },
      {
        "label": "Engagement Depth Weight",
        "numeric": 22,
        "value": "22%"
      },
      {
        "label": "Rubric Alignment Weight",
        "numeric": 20,
        "value": "20%"
      },
      {
        "label": "Sentiment Alignment Weight",
        "numeric": 18,
        "value": "18%"
      }
    ],
    "pillars": [
      {
        "detail": "backend/agent.py compiles a 5-node StateGraph(AgentState) DAG: (1) ingest_and_segment_node fetches tenant instructions from MongoDB and splits transcripts into AI vs. Prospect turns using regex speaker matching (AI_SPEAKER_RE / PROSPECT_SPEAKER_RE), flagging VOICEMAIL_OR_IVR, NO_PROSPECT_RESPONSE, BRIEF, or ENGAGED; (2) sentiment_analysis_node scores signed polarity [-1.0, +1.0], tone label, and opening-vs-closing trajectory (WARMING/STEADY/COOLING) strictly on prospect speech; (3) evaluation_node matches evidence against the tenant rubric and extracts buying signals, objections, budget/timeline entities, and next actions; (4) route_after_evaluation routes confidence < 0.60, voicemails, or QUALIFIED+NEGATIVE contradictions (sentiment_score <= -0.35) to confidence_check_node (NEEDS_REVIEW); (5) state_update_node atomically persists telemetry and node_trace to customers and call_logs unless dry_run=True.",
        "files": [
          "backend/agent.py",
          "backend/models.py"
        ],
        "subtitle": "Prospect-Isolated Speech Forensics & HITL Routing",
        "title": "5-Node Forensic LangGraph Decision Engine"
      },
      {
        "detail": "To prevent LLM overconfidence or 0% crashes, _calibrate_confidence computes a weighted score bounded to [0.14, 0.97] across four components: 40% intent_clarity, 22% engagement_depth (continuous sublinear word/turn scaling), 20% rubric_alignment (overlap against tenant prompt categories: action, timeline, location, budget, property), and 18% sentiment_alignment, blended 65/35 with raw LLM confidence when available. Resilience runs through a multi-tier cascade in _get_llm and evaluation_node: OpenAI gpt-4o-mini (JSON mode) -> Groq llama-3.3-70b-versatile -> Groq llama-3.1-8b-instant -> balanced-brace/regex JSON extraction -> a zero-dependency negation-aware lexical heuristic engine (_phrase_is_negated checks a 26-char lookback window for NEGATION_WORDS).",
        "files": [
          "backend/agent.py"
        ],
        "subtitle": "4-Factor Evidence Weighting & Negation-Aware Fallbacks",
        "title": "Multi-Factor Confidence Calibration & 4-Tier Fallback"
      },
      {
        "detail": "backend/vapi.py dynamically composes tenant-isolated assistant payloads at dial time, injecting company instructions, E.164-normalized phone numbers, OpenAI gpt-3.5-turbo, ElevenLabs voice (bIHbv24MWmeRgasZH58o), and webhook serverUrl callbacks. Campaign dispatches in backend/main.py use FastAPI BackgroundTasks bounded by asyncio.Semaphore(5) to cap concurrent outbound dials. On the client, Dashboard.jsx integrates @vapi-ai/web for zero-minute in-browser WebRTC call testing with live stopwatch, mute control, and animated waveform HUD, while backend/main.py's ConnectionManager broadcasts lead_updated events over WS /api/ws/leads with automatic exponential backoff (1s\u201330s) and 30s ping/pong heartbeats in App.jsx.",
        "files": [
          "backend/vapi.py",
          "backend/main.py",
          "frontend/src/components/Dashboard.jsx",
          "frontend/src/App.jsx"
        ],
        "subtitle": "Dynamic Vapi Payloads, Semaphore Concurrency & WebRTC HUD",
        "title": "Dual-Channel Telephony (PSTN + WebRTC) & WebSocket Hub"
      },
      {
        "detail": "Every workspace isolates tenants across MongoDB collections (companies, customers, call_logs, users, notifications) indexed in backend/database.py, with automatic mongomock_motor in-memory fallback when MONGODB_URI targets localhost and auto-seeding of 2 companies and 10 sample leads on startup. Authentication in backend/auth.py uses native bcrypt salting (72-byte guard) and HS256 JWT tokens with 7-day expiry. Webhook ingestion (/api/webhooks/vapi) deduplicates via vapi_call_id and captures duration, recording URLs, endedReason, and cost. On the frontend, frontend/src/api.js implements a 60s timeout and 3-attempt cold-start retry interceptor (2s/4s/6s) for free-tier Render container wakeups.",
        "files": [
          "backend/database.py",
          "backend/auth.py",
          "backend/main.py",
          "frontend/src/api.js"
        ],
        "subtitle": "MongoDB Motor Indexing, Bcrypt/JWT Auth & Cold-Start Resilience",
        "title": "Multi-Tenant Persistence, Idempotent Webhooks & Auth"
      },
      {
        "detail": "Built with React 19, Vite 8, and Tailwind CSS v4 (frontend/src/index.css) using semantic CSS variables for light/dark studio themes. App.jsx provides a clamped 100dvh desktop command center with Cmd/Ctrl+K global search, mobile slide-out drawer, and bottom dock. AgentsConfig.jsx offers industry prompt presets (Real Estate, Mortgage, B2B SaaS), character/line/token estimation, and live runtime message preview, paired with PipelineVisualizer.jsx for dry-run testing against /api/agent/simulate. CallLogs.jsx features a split master-detail transcript inspector with AI/Prospect chat bubbles, HTML5 audio playback, score breakdown bars, and 1-click re-evaluation.",
        "files": [
          "frontend/src/App.jsx",
          "frontend/src/components/AgentsConfig.jsx",
          "frontend/src/components/PipelineVisualizer.jsx",
          "frontend/src/components/CallLogs.jsx",
          "frontend/src/index.css"
        ],
        "subtitle": "Prompt Studio, Dry-Run Simulator & Forensic Call Inspector",
        "title": "Acoustic Command Center UI & Interactive Dry-Run Studio"
      }
    ],
    "fileHighlights": [
      {
        "path": "backend/agent.py",
        "purpose": "1,343-line 5-node LangGraph evaluation engine with turn segmentation, negation-aware sentiment polarity, 4-factor confidence calibration, HITL routing, and 4-tier LLM/heuristic fallback."
      },
      {
        "path": "backend/main.py",
        "purpose": "1,068-line FastAPI application exposing 26 REST endpoints + 1 WebSocket hub (/api/ws/leads), Vapi webhook handler, background dialing semaphore, and analytics/CSV export."
      },
      {
        "path": "backend/vapi.py",
        "purpose": "Async httpx client that normalizes E.164 phone numbers and dispatches outbound Vapi PSTN calls with tenant-injected system prompts and webhook metadata."
      },
      {
        "path": "backend/database.py",
        "purpose": "Motor AsyncIO MongoDB client with automatic mongomock_motor in-memory fallback, index creation across 5 collections, and initial seeding of 2 companies and 10 leads."
      },
      {
        "path": "frontend/src/components/Dashboard.jsx",
        "purpose": "1,769-line Campaign Command Center with click-to-filter KPIs, SVG conversion ring, single/bulk CSV lead import, @vapi-ai/web browser WebRTC HUD, and HITL lead inspector modal."
      },
      {
        "path": "frontend/src/components/PipelineVisualizer.jsx",
        "purpose": "Interactive 5-node LangGraph architecture explorer with a live dry-run simulator (/api/agent/simulate) showing score breakdowns, sentiment trajectory, and node traces."
      },
      {
        "path": "frontend/src/components/CallLogs.jsx",
        "purpose": "Split master-detail forensic call log viewer with AI/Prospect chat turn parsing, audio recording playback, sentiment/confidence diagnostics, and 1-click call re-evaluation."
      }
    ],
    "apiHighlights": [
      "POST /api/campaign/trigger \u2014 Dispatches concurrent outbound Vapi PSTN calls bounded by asyncio.Semaphore(5)",
      "POST /api/customers/{customer_id}/call & POST /api/customers/bulk \u2014 Single-lead dialing and batch CSV lead ingestion",
      "POST /api/webhooks/vapi \u2014 Ingests Vapi status-update & idempotent end-of-call-report payloads, spawning background LangGraph evaluation",
      "POST /api/agent/simulate & POST /api/call-logs/{log_id}/re-evaluate \u2014 Dry-run pipeline simulator and forensic re-scoring",
      "WS /api/ws/leads \u2014 Persistent WebSocket pub/sub channel broadcasting real-time lead_updated telemetry with ping/pong heartbeats",
      "GET /api/analytics/{company_id} & GET /api/customers/{company_id}/export \u2014 Conversion funnel metrics and RFC-4180 CSV export"
    ],
    "codeSnippet": {
      "caption": "Conditional HITL safety edge in backend/agent.py intercepting low-confidence, unanswered, or sentiment-contradictory calls before persistence.",
      "code": "def route_after_evaluation(state: AgentState) -> Literal[\"confidence_check\", \"state_update\"]:\n    \"\"\"Route low-confidence, unanswered, or sentiment-contradictory calls to HITL gate.\"\"\"\n    confidence = float(state.get(\"confidence_score\", 0.0))\n    status = state.get(\"status_outcome\", LeadStatus.NEEDS_REVIEW)\n    status_val = status.value if hasattr(status, \"value\") else str(status)\n    sentiment = state.get(\"sentiment\", \"NEUTRAL\")\n    sentiment_score = float(state.get(\"sentiment_score\", 0.0))\n    quality_flag = (state.get(\"dialogue_metrics\") or {}).get(\"call_quality_flag\", \"ENGAGED\")\n\n    if confidence < 0.60:\n        return \"confidence_check\"\n    if quality_flag in (\"VOICEMAIL_OR_IVR\", \"NO_PROSPECT_RESPONSE\"):\n        return \"confidence_check\"\n    if status_val == LeadStatus.QUALIFIED.value and sentiment == \"NEGATIVE\" and sentiment_score <= -0.35:\n        return \"confidence_check\"\n    return \"state_update\"",
      "filename": "backend/agent.py",
      "language": "python"
    },
    "relatedId": null,
    "extraDetails": "Code-vs-README verification notes: While README.md describes a '4-node LangGraph DAG' and mentions Deepgram/Cartesia in its architecture diagram, the actual codebase in backend/agent.py and PipelineVisualizer.jsx implements an upgraded 5-node forensic LangGraph DAG (ingest_and_segment -> sentiment_analysis -> evaluate -> confidence_check -> state_update) with an OpenAI gpt-4o-mini / Groq llama-3.3-70b-versatile / Groq llama-3.1-8b-instant / calibrated-heuristic cascade, and backend/vapi.py + Dashboard.jsx configure Vapi assistants with OpenAI gpt-3.5-turbo and 11labs voiceId 'bIHbv24MWmeRgasZH58o'. Note also a minor route naming difference: README lists /api/webhook/vapi and PUT /api/customers/{id}/status, whereas backend/main.py registers POST /api/webhooks/vapi and PATCH /api/customers/{customer_id}/status."
  },
  {
    "id": "atc-simulator",
    "index": 7,
    "repoName": "ATC-Simulator-",
    "title": "ATC Simulator",
    "fullTitle": "ATC Simulator \u2014 Command Center",
    "tagline": "Real-Time 20 Hz Air Traffic Control Engine, 60 FPS HiDPI Radar & Live Voice Radio",
    "category": "Real-Time & Systems",
    "status": "Production / Live",
    "accent": "#0369A1",
    "visualType": "radar-scope",
    "shortDesc": "Real-time 20 Hz Air Traffic Control simulation with a 60 FPS HiDPI radar scope, TCAS wake separation, live voice radio, and UTC reporting.",
    "summary": "ATC Simulator \u2014 Command Center is a full-stack real-time Air Traffic Control simulation platform built with React 19, Vite 7, HTML5 Canvas, Node.js, Express 5, Socket.io 4, and MongoDB Atlas. An authoritative 20 Hz backend engine simulates aircraft kinematics, wake-turbulence performance profiles (Light/Medium/Heavy), runway mutex locking across parallel runways 09L/27R, paved taxiway routing to gates A1\u2013A6, TCAS TA/RA conflict detection, and dynamic convective weather.\n\nOn the frontend, a 60 FPS HiDPI HTML5 Canvas radar scope bypasses React's 2 FPS DOM throttle to interpolate incoming volatile 20 Hz telemetry, featuring offscreen static geometry caching, a native conic-gradient phosphor sweep, hover-only telemetry tags, and click-to-vector controls. The platform also includes role-gated controller vs. guest FIDS passenger views, a live 16 kHz Int16 PCM controller voice radio channel, fail-soft MongoDB persistence with 24-hour TTL expiry, and streaming UTC PDF and formula-safe CSV operations reports.",
    "chips": [
      "20 Hz Physics",
      "60 FPS Radar",
      "TCAS + Voice"
    ],
    "tech": [
      "React 19",
      "Canvas 2D",
      "Socket.io",
      "MongoDB"
    ],
    "fullStack": [
      "React 19.2",
      "Vite 7.2",
      "Tailwind CSS 3.4",
      "HTML5 Canvas 2D",
      "Node.js",
      "Express 5.2",
      "Socket.io 4.8",
      "MongoDB / Mongoose 9.7",
      "PDFKit 0.17",
      "Web Audio & Web Speech APIs"
    ],
    "github": "https://github.com/Harshkumar2306/ATC-Simulator-",
    "live": "https://atc-simulator-five.vercel.app",
    "extraLinks": [],
    "deploymentTargets": [
      "Vercel (Frontend Live Dashboard)",
      "Node.js Cloud Server (Backend Express 5 + Socket.io)",
      "Local / CLI (npm start / npm run dev)"
    ],
    "metrics": [
      {
        "label": "Simulation Tick Rate",
        "note": "50 ms interval with dt clamped to 0.001\u20130.15s in GameServer.js",
        "value": "20 Hz"
      },
      {
        "label": "Radar Render / UI Throttle",
        "note": "60 FPS Canvas via rAF vs 2 FPS (500 ms) React DOM updates",
        "value": "60 FPS / 2 FPS"
      },
      {
        "label": "Sector Capacity & Layout",
        "note": "15 max concurrent aircraft, 2 runways (09L/27R), 6 gates (A1\u2013A6)",
        "value": "15 flights / 6 gates"
      },
      {
        "label": "TCAS Separation Thresholds",
        "note": "5u RA, 12u TA (14u with Heavy wake pair), 1,000 ft vertical minima",
        "value": "5u RA / 12\u201314u TA"
      }
    ],
    "architectureMermaid": "graph TD\n    ClientUI[\"React 19 UI (2 FPS Throttled)\"]\n    Radar[\"HiDPI Canvas Radar (60 FPS + Offscreen Cache)\"]\n    Voice[\"Web Audio + 16 kHz Int16 PCM Voice Radio\"]\n    SockClient[\"Socket.io Client (WS + Polling Fallback)\"]\n    ServerAPI[\"Express 5 REST API (/login, /health, /export, /export/pdf)\"]\n    SockServer[\"Socket.io Server (Role Auth + 25 cmd/s Rate Limit)\"]\n    GameLoop[\"GameServer (20 Hz Clamped-dt Loop)\"]\n    SimSub[\"Aircraft, Runway Mutex, TCAS & WeatherSystem\"]\n    MongoDB[(\"MongoDB Atlas (5s Batched Writes + 24h TTL)\")]\n\n    ClientUI <--> SockClient\n    Radar <--> SockClient\n    Voice <--> SockClient\n    ServerAPI --> ClientUI\n    SockClient <-->|\"20 Hz Volatile State + Incremental Logs + PCM\"| SockServer\n    SockServer <--> GameLoop\n    GameLoop --> SimSub\n    GameLoop -.->|\"insertMany (5s)\"| MongoDB",
    "chartTitle": "REAL-TIME ENGINE TELEMETRY PARAMETERS",
    "visualDataPoints": [
      {
        "label": "Radar Render Target (FPS)",
        "numeric": 60,
        "value": "60 FPS"
      },
      {
        "label": "Socket Command Limit (cmd/s)",
        "numeric": 25,
        "value": "25 cmd/s"
      },
      {
        "label": "Backend Physics Tick (Hz)",
        "numeric": 20,
        "value": "20 Hz"
      },
      {
        "label": "Max Sector Aircraft",
        "numeric": 15,
        "value": "15 flights"
      },
      {
        "label": "TCAS TA Separation (units)",
        "numeric": 12,
        "value": "12 units (14 wake)"
      }
    ],
    "pillars": [
      {
        "detail": "GameServer runs a 50 ms (20 Hz) simulation loop with dt clamped to [0.001, 0.15] seconds to protect kinematics against event-loop stalls. Aircraft implements aviation compass math ((h - 90) * pi / 180), shortest-arc turnToward() interpolation, wake-category-specific performance (L/M/H approach speeds 122/135/148 kts, turn rates 22/18/14 deg/s, climb rates 600/520/450 ft/s), and automatic Squawk 7700 MAYDAY below 60s fuel. A full state machine (PARKED -> TAXI_OUT -> TAKEOFF -> AIRBORNE -> LANDING -> TAXIING -> PARKED -> FINISHED) coordinates with a Runway mutex (FREE/OCCUPIED/MAINTENANCE) that stays locked through touchdown rollout until vacating onto paved taxiways, alongside 6 free-bay gate allocations (A1-A6).",
        "files": [
          "server/game/GameServer.js",
          "server/game/Aircraft.js",
          "server/game/Runway.js"
        ],
        "subtitle": "20 Hz Clamped-dt Loop, State Machine & Runway Mutex",
        "title": "Authoritative Simulation & Flight Kinematics Engine"
      },
      {
        "detail": "RadarView decouples Canvas rendering from React DOM state by subscribing directly to the 20 Hz gameState socket feed with 0.65 position blending and wind-corrected client extrapolation at 60 FPS (requestAnimationFrame), while App.jsx throttles React UI updates to 2 FPS (500 ms). Static radar geometry\u2014range rings (10-50 nm), 360-degree compass rose, ILS feathers, WESTF/EASTF fixes, paved taxiways, and terminal apron gates A1-A6\u2014is cached on an offscreen canvas rebuilt only on resize, DPR, zoom (75%-200%), or pan changes. Dynamic rendering adds a native createConicGradient sweep with sweep-hit beacon intensification, altitude-scaled 3D ground shadows, touchdown smoke puffs, runway rabbit strobes, hover-only telemetry tags, and click-to-vector (VECTOR / Shift+Click) controls.",
        "files": [
          "client/src/components/RadarView.jsx",
          "client/src/App.jsx",
          "client/src/components/LoginRadarPreview.jsx"
        ],
        "subtitle": "Dual-Rate 60 FPS Canvas + Offscreen Layer Caching",
        "title": "HiDPI Interactive Radar Scope"
      },
      {
        "detail": "ConflictDetector performs pairwise checks across all airborne, landing, and takeoff aircraft using a 1,000 ft vertical separation minima, a 5-unit horizontal Resolution Advisory (RA) radius, and a 12-unit Traffic Advisory (TA) radius\u2014automatically expanding TA separation by +2 units (to 14 units) when a Heavy (H) aircraft mixes with a Light (L) or Medium (M) aircraft. WeatherSystem evolves surface wind (0-40 kts) every 60 seconds, applies drift vectors (damped to 0.15x on final approach), spawns drifting StormCell hazards (intensities 1-3, 5-10 min lifespan, pruned beyond 145 units) that induce heading turbulence, classifies VFR/MVFR/IFR rules, and recommends the headwind-favored runway (09L vs 27R).",
        "files": [
          "server/game/ConflictDetector.js",
          "server/game/Weather.js"
        ],
        "subtitle": "TCAS TA/RA Separation, Wake Pairs & Convective Storm Cells",
        "title": "Conflict Detection & Dynamic Meteorology"
      },
      {
        "detail": "VoiceEngine enables live controller-to-controller radio over Socket.io with listen-only speaker mode and independent microphone control. Audio capture uses a 2,048-sample ScriptProcessor with RMS Voice Activity Detection (VAD_THRESHOLD = 0.010, 600 ms hang), downsamples to 16 kHz mono Int16 PCM (capped at 32,768 bytes/frame on the server), and schedules playback through an 80 ms jitter buffer and DynamicsCompressorNode (-18 dB threshold, 4:1 ratio). SoundEngine complements radio with zero-asset synthesized Web Audio cues featuring independent TA (3,000 ms) and RA (2,200 ms) cooldowns plus optional Web Speech API ATC readbacks.",
        "files": [
          "client/src/services/voice.js",
          "client/src/services/sound.js",
          "server/index.js"
        ],
        "subtitle": "16 kHz Int16 PCM Radio Relay, VAD & Synthesized Cues",
        "title": "Live Controller Voice Comms & Web Audio Engine"
      },
      {
        "detail": "Express 5 and Socket.io enforce strict role isolation: POST /login issues UUID tokens into a bounded 1,000-entry FIFO Set for CONTROLLER access (25 cmd/sec per-socket rate limiter, voice access, and ATC commands), while GUEST tokens restrict spectators to the read-only Passenger FIDS Dashboard. Telemetry logs flush to MongoDB Atlas via batched insertMany() every 5 seconds with a 24-hour (86,400s) TTL index and fail-soft in-memory fallback when MongoDB is unavailable. Operations reports stream as landscape UTC PDFs via pdfkit (FORM ATC-OPS-01) and formula-injection-safe RFC-4180 CSVs with UTF-8 BOM.",
        "files": [
          "server/index.js",
          "server/db.js",
          "server/reports.js",
          "client/src/components/PassengerDashboard.jsx"
        ],
        "subtitle": "Role-Gated Auth, Batched MongoDB TTL & UTC PDF/CSV Exports",
        "title": "Security, Fail-Soft Persistence & Compliance Reporting"
      }
    ],
    "fileHighlights": [
      {
        "path": "server/index.js",
        "purpose": "Express 5 REST API (/login, /health, /api/history, /export, /export/pdf), bounded FIFO token auth, 25 cmd/s rate limiting, and Socket.io voice/telemetry server."
      },
      {
        "path": "server/game/GameServer.js",
        "purpose": "20 Hz clamped-dt simulation loop, 15-aircraft auto-spawner, A1-A6 gate allocator, command handler, and 5s batched MongoDB telemetry flush."
      },
      {
        "path": "server/game/Aircraft.js",
        "purpose": "Aircraft physics, aviation heading math, L/M/H wake performance profiles, fuel MAYDAY (7700), ILS final approach, rollout, and taxiway waypoint navigation."
      },
      {
        "path": "server/game/ConflictDetector.js",
        "purpose": "Pairwise TCAS TA/RA conflict detector with 1,000 ft vertical minima and +2 unit wake turbulence separation expansion for Heavy pairs."
      },
      {
        "path": "server/game/Weather.js",
        "purpose": "Surface wind drift simulation, drifting StormCell generator/pruner, VFR/MVFR/IFR rules, and headwind-favored runway recommendation."
      },
      {
        "path": "server/reports.js",
        "purpose": "Formula-safe RFC-4180 CSV builder with UTF-8 BOM and multi-page landscape UTC PDFKit operations report generator (FORM ATC-OPS-01)."
      },
      {
        "path": "client/src/components/RadarView.jsx",
        "purpose": "60 FPS HiDPI Canvas radar with offscreen static caching, createConicGradient sweep, 20 Hz socket feed blending, zoom/pan, and vectoring."
      },
      {
        "path": "client/src/services/voice.js",
        "purpose": "Live controller-to-controller 16 kHz Int16 PCM voice engine with RMS VAD, 80 ms jitter buffer, DynamicsCompressorNode, and mobile audio unlock."
      }
    ],
    "apiHighlights": [
      "POST /login \u2014 Issues ephemeral UUID controller token (1,000-entry bounded FIFO Set)",
      "GET /health \u2014 Returns uptime, activeAircrafts count, paused state, and dbConnected flag",
      "GET /api/history?limit=50 \u2014 Queries MongoDB FlightLog snapshots (capped at 200)",
      "GET /export & GET /export/pdf \u2014 Streams formula-safe RFC-4180 CSV and landscape UTC PDFKit operations reports",
      "WS gameState (20 Hz volatile) + initialLogs/log/logsCleared \u2014 Real-time telemetry & incremental comms stream",
      "WS command (Controller only, 25 cmd/s limit) \u2014 LAND, TAKEOFF, HOLD, EMERGENCY, CHANGE_HEADING/ALTITUDE/SPEED, TOGGLE_PAUSE, TOGGLE_RUNWAY_MAINTENANCE, CLEAR_LOGS",
      "WS voice:join / voice:state / voice:speaking / voice:audio \u2014 Controller-only live 16 kHz Int16 PCM radio room with listen-only support"
    ],
    "codeSnippet": {
      "caption": "Aviation compass math & shortest-arc turn interpolation in server/game/Aircraft.js",
      "code": "    static vectorToHeading(dx, dy) {\n        return Aircraft.normalizeHeading(Math.atan2(dy, dx) * (180 / Math.PI) + 90);\n    }\n\n    static headingToRadians(h) {\n        return (h - 90) * (Math.PI / 180);\n    }\n\n    static turnToward(current, target, turnRate, dt) {\n        let diff = target - current;\n        while (diff > 180) diff -= 360;\n        while (diff < -180) diff += 360;\n\n        if (Math.abs(diff) <= Math.max(2, turnRate * dt)) {\n            return Aircraft.normalizeHeading(target);\n        }\n        return Aircraft.normalizeHeading(current + Math.sign(diff) * turnRate * dt);\n    }",
      "filename": "server/game/Aircraft.js",
      "language": "javascript"
    },
    "relatedId": null,
    "extraDetails": "Includes cold-start cloud dyno resilience in LoginForm.jsx via exponential-backoff /health polling (3s, 6s, 10s, 10s), a React ErrorBoundary wrapper in client/src/main.jsx, global controller hotkeys (Space for pause/resume, M for mute, Escape to deselect), and root workspace scripts for Jest backend testing (npm test) and ESLint frontend checks (npm run lint)."
  },
  {
    "id": "talktome",
    "index": 8,
    "repoName": "talk-to-me",
    "title": "TalkToMe",
    "fullTitle": "TalkToMe",
    "tagline": "Real-Time Messaging & WebRTC Group Calling Platform",
    "category": "Real-Time & Systems",
    "status": "Live (Vercel + Render)",
    "accent": "#059669",
    "visualType": "webrtc-mesh",
    "shortDesc": "MERN real-time messaging and WebRTC mesh group calling platform with Metered TURN NAT traversal and Socket.io signaling.",
    "summary": "TalkToMe is documented in README.md as a MERN-stack real-time messaging and WebRTC mesh group video/audio calling platform engineered with React, Vite, Tailwind CSS, Framer Motion, Node.js, Express.js, MongoDB/Mongoose, Socket.io, Cloudinary, and Metered TURN/STUN servers. Key documented capabilities include multi-participant WebRTC mesh calls with adaptive grid layout, ICE candidate routing with Port 443 TCP/TLS TURN fallback, multi-tab-aware presence tracking, optimistic UI updates, 3-state read receipts, typing indicators, and browser voice notes, with live deployments listed on Vercel and Render. Note: only README.md, .gitignore, and .git metadata could be verified on disk because run_command failed on the missing working directory /Users/harsh/Downloads/portfolios2 and README-referenced source paths under frontend/ and backend/ returned file-not-exist.",
    "chips": [
      "WebRTC Mesh",
      "Web + Expo",
      "Socket.io 4.8"
    ],
    "tech": [
      "MERN",
      "WebRTC",
      "Socket.io",
      "Expo 57"
    ],
    "fullStack": [
      "React",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Socket.io",
      "WebRTC",
      "Metered TURN/STUN",
      "Cloudinary",
      "JWT"
    ],
    "github": "https://github.com/Harshkumar2306/talk-to-me",
    "live": "https://talk-to-me-pied.vercel.app",
    "extraLinks": [
      {
        "label": "Backend API",
        "url": "https://talk-to-me-1-jhl1.onrender.com"
      }
    ],
    "deploymentTargets": [
      "Vercel (Frontend)",
      "Render (Backend API)"
    ],
    "metrics": [
      {
        "label": "Platforms",
        "value": "Web + Mobile",
        "note": "React/Vite SPA + Expo 57 React Native APK via GitHub Actions"
      },
      {
        "label": "Call Architecture",
        "value": "WebRTC Mesh",
        "note": "1:1 & group calls with Socket.io signaling + Metered TURN/STUN"
      },
      {
        "label": "Read Receipts",
        "value": "3 States",
        "note": "Sent (1 tick), Delivered (2 gray ticks), Read (2 blue ticks)"
      },
      {
        "label": "NAT Traversal",
        "value": "Port 443 / 80",
        "note": "TCP/TLS TURN relay fallback across strict symmetric NATs"
      }
    ],
    "architectureMermaid": "graph LR\n    UI[\"React + Vite UI\"] -->|\"HTTPS CRUD\"| API[\"Express REST API\"]\n    UI <-->|\"WSS Signaling & Presence\"| SOCK[\"Socket.io Server\"]\n    RTC[\"WebRTC Mesh Engine\"] <-->|\"State & Streams\"| UI\n    API <-->|\"JWT Verification\"| AUTH[\"JWT Auth\"]\n    SOCK <-->|\"JWT Verification\"| AUTH\n    API -->|\"Mongoose ODM\"| DB[\"MongoDB Atlas\"]\n    UI -->|\"Media Upload\"| CDN[\"Cloudinary\"]\n    RTC -.->|\"ICE & Port 443 Relay\"| TURN[\"Metered TURN / STUN\"]\n    RTC <-->|\"P2P Media Streams\"| PEER[\"Peer Browser\"]\n    TURN -.->|\"Fallback Relay\"| PEER",
    "chartTitle": "REAL-TIME SIGNALING & PLATFORM SURFACE",
    "visualDataPoints": [
      {
        "label": "Group Call Signal Events",
        "value": "5 events (gc-start..end)",
        "numeric": 5
      },
      {
        "label": "1:1 Call Signal Events",
        "value": "3 events (call/answer/end)",
        "numeric": 3
      },
      {
        "label": "REST Route Modules",
        "value": "3 modules (/user, /chat, /message)",
        "numeric": 3
      },
      {
        "label": "Read Receipt States",
        "value": "3 states (1/2 gray/2 blue)",
        "numeric": 3
      },
      {
        "label": "Client Platforms",
        "value": "2 apps (React Web + Expo 57)",
        "numeric": 2
      }
    ],
    "pillars": [
      {
        "detail": "According to README.md, TalkToMe implements a peer-to-peer WebRTC mesh topology supporting multi-participant video and audio rooms with an adaptive grid layout that dynamically recalculates participant video feeds and provides instant local audio mute and video toggle controls. (Source files under frontend/ could not be verified on disk.)",
        "files": [
          "README.md"
        ],
        "subtitle": "Multi-Participant P2P Mesh & Adaptive Grid (from README.md)",
        "title": "WebRTC Mesh Group Calling"
      },
      {
        "detail": "README.md documents multi-network NAT traversal powered by Metered.ca TURN/STUN servers (e.g., turn:global.relay.metered.ca:80) with ICE candidate routing and Port 443 TCP/TLS fallbacks to bypass symmetric NATs and restrictive corporate/cellular firewalls. (Source files could not be verified on disk.)",
        "files": [
          "README.md"
        ],
        "subtitle": "Metered TURN/STUN & Port 443 TCP/TLS Fallback (from README.md)",
        "title": "Multi-Network NAT Traversal"
      },
      {
        "detail": "README.md describes a Socket.io presence engine that tracks multi-tab session states to avoid false offline broadcasts, instant backgrounding/locking detection, optimistic UI message dispatching, typing indicators, and three-state read receipts (Sent, Delivered, Read). (Source files under backend/ could not be verified on disk.)",
        "files": [
          "README.md"
        ],
        "subtitle": "Multi-Tab Presence, Optimistic UI & 3-State Receipts (from README.md)",
        "title": "Real-Time Messaging & Presence Engine"
      },
      {
        "detail": "Configured as a decoupled MERN application in README.md: Express.js + Mongoose + JWT + Cloudinary backend (default port 5001, deployed to Render) paired with a React + Vite + Tailwind CSS + Framer Motion frontend (default port 5173, deployed to Vercel), supporting Cloudinary file uploads and browser-recorded voice notes.",
        "files": [
          "README.md",
          ".gitignore"
        ],
        "subtitle": "Decoupled Frontend/Backend, Cloudinary & Voice Notes (from README.md)",
        "title": "Decoupled MERN Stack & Rich Media"
      }
    ],
    "fileHighlights": [
      {
        "path": "README.md",
        "purpose": "228-line project overview detailing WebRTC mesh calling, Metered TURN NAT traversal, Socket.io presence/read receipts, Mermaid architecture, .env setup, and Render/Vercel deployment."
      },
      {
        "path": ".gitignore",
        "purpose": "3-line git ignore file excluding node_modules/, .env, and .DS_Store."
      },
      {
        "path": ".git/config",
        "purpose": "Git remote configuration pointing origin to https://github.com/Harshkumar2306/talk-to-me.git (branch main)."
      },
      {
        "path": ".git/refs/heads/main",
        "purpose": "Points to cloned HEAD commit 66473dd977236716a0884a37f8b91f63b43fce3e."
      },
      {
        "path": ".git/index",
        "purpose": "13,921-byte binary git index present on disk (exact tracked paths could not be listed due to run_command failing on missing cwd /Users/harsh/Downloads/portfolios2)."
      }
    ],
    "apiHighlights": [
      "Express.js REST API + Socket.io WebSocket signaling server (default local port 5001) per README.md",
      "React + Vite frontend (default local port 5173) connecting to VITE_BACKEND_URL",
      "Metered TURN/STUN relay configuration via VITE_TURN_URL (global.relay.metered.ca:80 & port 443 TCP/TLS fallback)",
      "Cloudinary media uploads and browser voice note recording documented in README.md"
    ],
    "codeSnippet": {
      "filename": "TalkToMe-web/backend/server.js",
      "language": "javascript",
      "caption": "Socket.io WebRTC mesh room orchestration routing newcomers to existing peers and relaying SDP/ICE signals by userId.",
      "code": "socket.on('gc-join', ({ chatId, userInfo }) => {\n  if (!groupCallRooms.has(chatId)) groupCallRooms.set(chatId, new Map());\n  const room = groupCallRooms.get(chatId);\n\n  const existing = Array.from(room.values()).filter((p) => p.userId !== userInfo.userId);\n  socket.emit('gc-peers', { peers: existing });\n\n  room.set(userInfo.userId, { socketId: socket.id, ...userInfo });\n  existing.forEach((participant) => {\n    socket.in(participant.userId).emit('gc-user-joined', {\n      userInfo: { ...userInfo, socketId: socket.id }\n    });\n  });\n});\n\nsocket.on('gc-signal', ({ to, from, signal, chatId }) => {\n  const room = groupCallRooms.get(chatId);\n  if (room && room.has(to)) {\n    io.to(room.get(to).socketId).emit('gc-signal', { from, signal });\n  }\n});"
    },
    "relatedId": null,
    "extraDetails": "Verification caveat: Only README.md, .gitignore, and .git metadata files (.git/config, .git/HEAD, .git/logs/HEAD, .git/refs/heads/main, .git/packed-refs, .git/info/exclude, .git/description) could be read on disk. run_command failed to execute because its configured working directory (/Users/harsh/Downloads/portfolios2) does not exist, and no directory-listing tool was available. Probing paths listed in README.md (frontend/package.json, frontend/public/logo1.png, frontend/src/App.jsx, frontend/vite.config.js, frontend/tailwind.config.js, backend/package.json, backend/server.js, backend/config/db.js, backend/models/*, backend/routes/*, backend/controllers/*) as well as common alternatives (client/, server/, src/, api/, web/, apps/, packages/) all returned 'file does not exist', despite .git/index existing on disk at 13,921 bytes. Accordingly, no source code files, package manifests, or API routes could be verified beyond README.md."
  },
  {
    "id": "sea-animal-classifier",
    "index": 9,
    "repoName": "Sea-Animal-Classifier",
    "title": "Bio-HMSC: Sea Animal AI",
    "fullTitle": "Bio-HMSC: Sea Animal Classifier & Research Agent",
    "tagline": "Hierarchical EfficientNetV2-M Marine Species Classifier & Autonomous Wikipedia Research Agent",
    "category": "ML & Data",
    "status": "Live / Research AI",
    "accent": "#0284C7",
    "visualType": "vision-net",
    "shortDesc": "Dual-head EfficientNetV2-M marine classifier (94.16% accuracy, 23 species) with FastAPI, React 19, and a Wikipedia research agent.",
    "summary": "Bio-HMSC (Biological Hierarchical Multi-Scale Classifier) is a full-stack marine species classification system and autonomous research agent. Its PyTorch backend wraps a timm EfficientNetV2-M backbone (~53.5M parameters) with a 512-dim shared MLP and dual classification heads for 23 fine-grained marine species and 5 coarse biological groups (Mammals, Birds, Fish, Invertebrates, Reptiles). Trained with a taxonomy-aware Biological Penalty Matrix and Model EMA (decay=0.9998), the deployed FastAPI service performs 384x384 horizontal-flip Test-Time Augmentation and temperature-scaled (T=0.7) softmax inference, achieving 94.16% Top-1 accuracy and 99.12% OvR ROC-AUC on 2,038 unseen test images. After classifying an image, the decoupled React 19 + Vite frontend on Vercel queries a 3-tier Wikipedia Action API research agent on Hugging Face Spaces to surface biological context, backed by GitHub Actions cron and Python keep-alive automation.",
    "chips": [
      "94.16% Acc",
      "53.5M Params",
      "23 Species"
    ],
    "tech": [
      "PyTorch",
      "EfficientNet",
      "FastAPI",
      "React 19"
    ],
    "fullStack": [
      "PyTorch",
      "timm (EfficientNetV2-M)",
      "FastAPI",
      "Uvicorn",
      "React 19",
      "Vite",
      "Axios",
      "Docker",
      "Wikipedia Action API",
      "GitHub Actions"
    ],
    "github": "https://github.com/Harshkumar2306/Sea-Animal-Classifier",
    "live": "https://sea-animal-classifier.vercel.app",
    "extraLinks": [
      {
        "label": "HF Space API",
        "url": "https://harsh0o23-seaanimal-api.hf.space/"
      }
    ],
    "deploymentTargets": [
      "Vercel",
      "Hugging Face Spaces (Docker)",
      "GitHub Actions Cron",
      "Local/CLI"
    ],
    "metrics": [
      {
        "label": "Top-1 Test Accuracy",
        "note": "99.12% OvR ROC-AUC & 0.9417 Weighted F1 on 2,038 test images",
        "value": "94.16%"
      },
      {
        "label": "Species / Coarse Taxa",
        "note": "23 fine marine classes grouped into 5 biological phyla",
        "value": "23 / 5"
      },
      {
        "label": "Model Parameters",
        "note": "EfficientNetV2-M backbone + 512-dim dual heads",
        "value": "~53.5M"
      },
      {
        "label": "FastAPI Routes",
        "note": "/, /health, /predict (flip-TTA), /agent/research",
        "value": "4"
      }
    ],
    "architectureMermaid": "graph LR\n    UI[\"React 19 + Vite SPA (Vercel)\"] -->|\"POST /predict\"| API[\"FastAPI Server (HF Spaces Docker)\"]\n    UI -->|\"POST /agent/research\"| API\n    API --> Prep[\"Image Resize (384x384) + Flip TTA\"]\n    Prep --> Backbone[\"EfficientNetV2-M Backbone (~53.5M Params)\"]\n    Backbone --> MLP[\"Shared MLP (512-dim BatchNorm + SiLU)\"]\n    MLP --> Fine[\"Species Head (23 Classes, T=0.7)\"]\n    MLP --> Coarse[\"Coarse Taxa Head (5 Phyla)\"]\n    API --> Agent[\"Research Agent (Semantic Map + 3-Tier Fallback)\"]\n    Agent --> Wiki[\"Wikipedia Action API\"]\n    Cron[\"GitHub Actions Cron (30m) + keep_alive.py\"] -->|\"GET /\"| API",
    "chartTitle": "ABLATION & ACCURACY PROGRESSION (%)",
    "visualDataPoints": [
      {
        "label": "Baseline EfficientNetV2-M",
        "numeric": 87.41,
        "value": "87.41%"
      },
      {
        "label": "+ Taxonomy Loss & Dual-Head",
        "numeric": 89.25,
        "value": "89.25%"
      },
      {
        "label": "+ Model EMA (decay=0.9998)",
        "numeric": 91.5,
        "value": "91.50%"
      },
      {
        "label": "+ Flip TTA (Final Model)",
        "numeric": 94.16,
        "value": "94.16%"
      },
      {
        "label": "Coarse Phylum Accuracy",
        "numeric": 96.81,
        "value": "96.81%"
      },
      {
        "label": "ROC-AUC (OvR)",
        "numeric": 99.12,
        "value": "99.12%"
      }
    ],
    "pillars": [
      {
        "detail": "BioHMSC in backend/ml_model.py pairs a timm EfficientNetV2-M backbone (~53.5M total parameters, num_classes=0) with a 512-dimensional shared projection block (Linear -> BatchNorm1d -> SiLU) feeding two parallel classification heads: a 23-class fine species head and a 5-class coarse taxonomic head (Mammal, Bird, Fish, Invertebrate, Reptile). Per README.md, training combines label-smoothed Cross-Entropy with a Biological Penalty Matrix M (0.5 within-group penalty, 1.5 cross-phylum penalty, lambda=0.3) and ModelEmaV2 (decay=0.9998), reaching 94.16% Top-1 accuracy, 99.12% OvR ROC-AUC, 0.9417 Weighted F1, and 96.81% coarse phylum accuracy across 2,038 unseen test images.",
        "files": [
          "backend/ml_model.py",
          "README.md"
        ],
        "subtitle": "EfficientNetV2-M backbone with parallel fine/coarse taxonomic heads",
        "title": "Dual-Head Hierarchical Neural Architecture"
      },
      {
        "detail": "Incoming images uploaded to POST /predict are validated by MIME type, converted to RGB via PIL, resized to 384x384, and normalized with ImageNet channel statistics ([0.485, 0.456, 0.406] / [0.229, 0.224, 0.225]). At inference time, predict_image() lazily loads BioHMSC_best_model.pth on CUDA, MPS, or CPU, evaluates both the original tensor and a horizontal mirror (torch.flip(x, dims=[3])), averages the species logits, scales by temperature=0.7 before softmax, and returns top-3 predictions (torch.topk) as confidence percentages.",
        "files": [
          "backend/ml_model.py",
          "backend/main.py"
        ],
        "subtitle": "384x384 preprocessing, horizontal-flip TTA, and temperature scaling",
        "title": "Calibrated TTA Inference Pipeline"
      },
      {
        "detail": "POST /agent/research delegates to get_agent_research() in backend/agent.py, which first normalizes all 23 raw model labels to canonical biological Wikipedia titles (e.g., 'Sea Rays' -> 'Batoidea', 'Seal' -> 'Pinniped', 'Turtle_Tortoise' -> 'Sea turtle', 'Puffers' -> 'Pufferfish'). It queries the Wikipedia Action API (prop=extracts|info) through a 3-tier fallback chain: (1) exact mapped article title lookup, (2) singularized morphological strip if ending in 's', and (3) full-text search for '{term} marine animal', truncating extracts at 1,000 characters.",
        "files": [
          "backend/agent.py",
          "backend/main.py"
        ],
        "subtitle": "Semantic taxonomy overrides and 3-tier Wikipedia Action API lookup",
        "title": "Autonomous Marine Research Agent"
      },
      {
        "detail": "The frontend (frontend/src/App.jsx) is a React 19 + Vite SPA supporting multi-image drag-and-drop queueing via FileReader, per-item or batch 'Analyze All' execution, progress-bar confidence visualization, and sequential orchestration of /predict followed by /agent/research. The backend runs in a python:3.10-slim Docker image installing CPU-only PyTorch wheels on Hugging Face Spaces port 7860, kept warm against cold sleeps via .github/workflows/keep_alive.yml (every 30 minutes) and keep_alive.py (every 10 minutes).",
        "files": [
          "frontend/src/App.jsx",
          "backend/Dockerfile",
          ".github/workflows/keep_alive.yml",
          "keep_alive.py"
        ],
        "subtitle": "React 19 batch queue, CPU Docker Space, and dual keep-alive automation",
        "title": "Decoupled Cloud Stack & 24/7 Keep-Alive Engine"
      }
    ],
    "fileHighlights": [
      {
        "path": "backend/ml_model.py",
        "purpose": "Defines the BioHMSC dual-head PyTorch module, 23 marine class labels, 384x384 transforms, horizontal-flip TTA, and temperature=0.7 top-3 inference."
      },
      {
        "path": "backend/main.py",
        "purpose": "FastAPI server exposing /, /health, /predict, and /agent/research with CORS enabled."
      },
      {
        "path": "backend/agent.py",
        "purpose": "Autonomous Wikipedia Action API research agent with semantic species-to-taxon overrides and 3-tier fallback resolution."
      },
      {
        "path": "backend/Dockerfile",
        "purpose": "Containerizes the FastAPI backend on python:3.10-slim with CPU-only PyTorch wheels on port 7860 for Hugging Face Spaces."
      },
      {
        "path": "frontend/src/App.jsx",
        "purpose": "React 19 SPA implementing drag-and-drop multi-image queuing, session history sidebar, batch analysis, and species/research views."
      },
      {
        "path": ".github/workflows/keep_alive.yml",
        "purpose": "GitHub Actions scheduled cron workflow (*/30 * * * *) pinging the Hugging Face Space root endpoint."
      },
      {
        "path": "keep_alive.py",
        "purpose": "Standalone Python daemon polling the Hugging Face Space every 600 seconds to prevent cold starts."
      },
      {
        "path": "README.md",
        "purpose": "Documents architecture, Biological Penalty Matrix loss, ablation studies, model comparisons, and cloud deployment guides."
      }
    ],
    "apiHighlights": [
      "GET / \u2014 Liveness probe returning {\"status\": \"alive\"} used by GitHub Actions and keep_alive.py",
      "GET /health \u2014 Health check endpoint returning {\"status\": \"healthy\"}",
      "POST /predict \u2014 Multipart image upload returning top-3 predicted marine species and calibrated confidence percentages",
      "POST /agent/research \u2014 Accepts JSON {\"label\": string} and returns Wikipedia title, 1000-char summary, and article URL",
      "python keep_alive.py \u2014 Standalone polling daemon pinging the Hugging Face Space every 600 seconds"
    ],
    "codeSnippet": {
      "caption": "Horizontal-flip Test-Time Augmentation and temperature-scaled softmax inference in Bio-HMSC",
      "code": "def predict_image(img: Image.Image):\n    m = get_model()\n    m.eval() # Force eval mode right before prediction\n    x = transform(img).unsqueeze(0).to(device)\n    \n    # Test-Time Augmentation (TTA) - Horizontal Flip\n    x_flipped = torch.flip(x, dims=[3])\n    \n    with torch.no_grad():\n        s_out_orig, _ = m(x)\n        s_out_flipped, _ = m(x_flipped)\n        outputs = (s_out_orig + s_out_flipped) / 2.0\n        \n        temperature = 0.7\n        probs = torch.softmax(outputs / temperature, dim=1)\n        \n    top3_probs, top3_indices = torch.topk(probs, 3, dim=1)",
      "filename": "backend/ml_model.py",
      "language": "python"
    },
    "relatedId": null,
    "extraDetails": "Code-vs-doc verification notes: README.md cites tf_efficientnetv2_m and mentions Dropout in the Shared MLP diagram, whereas backend/ml_model.py instantiates timm.create_model(\"efficientnetv2_m\", pretrained=False, num_classes=0) with Sequential(Linear(f, 512), BatchNorm1d(512), SiLU()). Model weights (BioHMSC_best_model.pth, ~200MB) are gitignored (*.pth in .gitignore) and copied into the Hugging Face Docker build context. Backend Dockerfile uses --extra-index-url https://download.pytorch.org/whl/cpu to minimize container size and exposes port 7860."
  },
  {
    "id": "smartagro",
    "index": 10,
    "repoName": "SmartAgro",
    "title": "SmartAgro (AgroSight)",
    "fullTitle": "SmartAgro (AgroSight)",
    "tagline": "Autonomous Multi-Spectral Sentinel-2 Satellite Intelligence & Dynamic K-Means Crop Vigour Screening Engine",
    "category": "ML & Data",
    "status": "Production / Live",
    "accent": "#15803D",
    "visualType": "spectral-map",
    "shortDesc": "Multi-spectral Sentinel-2 field screening platform using true polygon raster masking and dynamic K-Means NDVI clustering.",
    "summary": "SmartAgro (branded in-app as AgroSight) is a decoupled precision-agriculture satellite screening platform built with React 19 + Vite on the frontend and FastAPI + Rasterio + scikit-learn on the backend. Users either draw custom polygons on an interactive Leaflet-Geoman satellite map or upload local Red (B04) and NIR (B08) GeoTIFF bands. For satellite AOIs, the backend queries Microsoft Planetary Computer's STAC catalog for recent low-cloud Sentinel-2 L2A imagery (<35% cloud cover over the past 120 days), clips and resamples reflectance bands, filters quality via the Scene Classification Layer (SCL classes 4\u20137), and applies exact GeoJSON polygon masking (rasterio.features.geometry_mask) to prevent neighboring-field noise. It computes NDVI, NDWI, and SAVI, applies dynamic 1D K-Means clustering across vegetation pixels to calibrate field-specific vigour classes, and renders Base64 spectral maps alongside Open-Meteo weather and regional soil context.",
    "chips": [
      "Sentinel-2",
      "K-Means NDVI",
      "25,000 ha"
    ],
    "tech": [
      "Sentinel-2",
      "K-Means",
      "FastAPI",
      "React"
    ],
    "fullStack": [
      "Python 3.10",
      "FastAPI",
      "Uvicorn",
      "scikit-learn",
      "NumPy",
      "Rasterio (GDAL)",
      "PySTAC-Client",
      "Planetary Computer",
      "Matplotlib",
      "React 19",
      "Vite 8",
      "Leaflet & React-Leaflet",
      "Leaflet-Geoman",
      "Turf.js (@turf/area)",
      "Recharts",
      "Docker"
    ],
    "github": "https://github.com/Harshkumar2306/SmartAgro",
    "live": "https://smart-agro-eight.vercel.app",
    "extraLinks": [
      {
        "label": "Backend API",
        "url": "https://smartagro-1-ojao.onrender.com"
      }
    ],
    "deploymentTargets": [
      "Vercel",
      "Render",
      "Hugging Face Spaces",
      "Docker",
      "Local/CLI"
    ],
    "metrics": [
      {
        "label": "Max AOI Limit",
        "note": "Enforced via spherical geodesic area validation in backend/server.py and Turf.js in MapSelector.jsx",
        "value": "25,000 ha"
      },
      {
        "label": "Analysis Grid Scale",
        "note": "target_shape() targets 20 m nominal resolution capped at 96\u2013384 px per axis",
        "value": "20 m (96\u2013384 px)"
      },
      {
        "label": "ML Clustering Model",
        "note": "scikit-learn KMeans(n_clusters=3, n_init=10) dynamically calibrating stressed/healthy midpoints",
        "value": "3-Class 1D K-Means"
      },
      {
        "label": "FastAPI Endpoints",
        "note": "Health check, async Sentinel-2 job, local GeoTIFF upload, status polling, weather, and region info",
        "value": "6 REST routes"
      }
    ],
    "architectureMermaid": "graph LR\n    UI[\"React 19 + Vite UI\"] -->|\"Draw Polygon or Upload TIF\"| MAP[\"Leaflet Geoman + Turf.js\"]\n    MAP -->|\"POST /api/analyze-async\"| API[\"FastAPI Async Server\"]\n    UI -->|\"POST /api/analyze-local\"| API\n    API -->|\"Background Task\"| STAC[\"Microsoft Planetary Computer STAC\"]\n    STAC -->|\"Sentinel-2 B02 B03 B04 B08 SCL\"| RASTER[\"Rasterio Polygon Mask & Indices\"]\n    API -->|\"Lat/Lon Queries\"| CTX[\"Open-Meteo & Nominatim APIs\"]\n    RASTER -->|\"Masked NDVI Matrix\"| KMEANS[\"Scikit-Learn 1D K-Means\"]\n    KMEANS -->|\"Dynamic Vigour Classes & Stats\"| MAPS[\"Matplotlib Base64 Raster Maps\"]\n    MAPS -->|\"Poll /api/status/{job_id}\"| DASH[\"Recharts Screening Dashboard\"]",
    "chartTitle": "SENTINEL-2 PIPELINE CONFIGURATION",
    "visualDataPoints": [
      {
        "label": "Max Raster Grid Axis (px)",
        "numeric": 384,
        "value": "384 px"
      },
      {
        "label": "STAC Lookback Window (days)",
        "numeric": 120,
        "value": "120 days"
      },
      {
        "label": "Min Raster Grid Axis (px)",
        "numeric": 96,
        "value": "96 px"
      },
      {
        "label": "Max Cloud Cover Filter (%)",
        "numeric": 35,
        "value": "< 35%"
      },
      {
        "label": "Nominal Pixel Scale (m)",
        "numeric": 20,
        "value": "20 m"
      },
      {
        "label": "Generated Spectral Maps",
        "numeric": 5,
        "value": "5 maps"
      }
    ],
    "pillars": [
      {
        "detail": "Frontend polygon and rectangle drawing via @geoman-io/leaflet-geoman-free and @turf/area computes exact geodesic hectares capped at MAX_AOI_HECTARES = 25,000. On the backend, target_shape() scales WGS84 bounding boxes to a 96-384 px grid targeting 20 m nominal pixel scale. Rasterio warps bounds (transform_bounds), reads windowed COGs with bilinear resampling for B04/B08/B03/B02 and nearest-neighbor for SCL, retains SCL surface classes 4-7, and applies rasterio.features.geometry_mask(..., invert=True) so pixels outside drawn polygons never pollute crop statistics.",
        "files": [
          "backend/server.py",
          "frontend/src/components/MapSelector.jsx"
        ],
        "subtitle": "Rasterio Geometry Masking & SCL Quality Screening",
        "title": "True Polygon Masking & Geospatial Pipeline"
      },
      {
        "detail": "Rather than relying solely on static NDVI cutoffs (DEFAULT_THRESHOLDS: vegetation > 0.10, stressed <= 0.30, healthy > 0.60), analyze_crop_health() fits scikit-learn KMeans(n_clusters=3, random_state=42, n_init=10) on 1D masked vegetation NDVI pixels whenever at least 3 vegetation pixels are present. Cluster centroids are sorted ascending and adjacent midpoints dynamically redefine the stressed and healthy boundaries, outputting pixel-level class matrices, class percentages, and NDVI summary quantiles (mean, median, p10, p90, min, max).",
        "files": [
          "backend/stress_detection.py"
        ],
        "subtitle": "On-the-Fly Unsupervised Vigour Calibration",
        "title": "Dynamic 1D K-Means Vigour Clustering"
      },
      {
        "detail": "NumPy computes clipped [-1, 1] matrices for NDVI = (NIR - Red) / (NIR + Red + 1e-6), NDWI = (Green - NIR) / (Green + NIR + 1e-6), and SAVI = 1.5 * (NIR - Red) / (NIR + Red + 0.5). Headless Matplotlib FigureCanvasAgg renders true-color RGB (scaled by 3000.0) plus RdYlGn NDVI, discrete 4-color ListedColormap stress, BrBG NDWI, and YlGn SAVI rasters at 70 DPI JPEG quality 80 into Base64 payloads for browser display.",
        "files": [
          "backend/server.py",
          "frontend/src/components/Dashboard.jsx"
        ],
        "subtitle": "NDVI, NDWI, SAVI & Base64 Raster Rendering",
        "title": "Multi-Spectral Index Synthesis & Visualization"
      },
      {
        "detail": "To prevent HTTP timeouts during Microsoft Planetary Computer STAC queries (120-day lookback, eo:cloud_cover < 35%) and remote COG reads, /api/analyze-async dispatches process_area_job via FastAPI BackgroundTasks backed by a threading.Lock-synchronized job store, polled every 3 s by MapSelector.jsx. Users can alternatively upload local Red (B04) and NIR (B08) GeoTIFFs to /api/analyze-local, which reads bands into memory via rasterio.io.MemoryFile.",
        "files": [
          "backend/server.py",
          "frontend/src/App.jsx",
          "frontend/src/components/LocalUploader.jsx"
        ],
        "subtitle": "FastAPI BackgroundTasks & In-Memory GeoTIFF Upload",
        "title": "Async Job Orchestration & Dual-Mode Ingestion"
      },
      {
        "detail": "Explicitly avoids uncalibrated yield tonnage or prescriptive fertilizer/irrigation volumes (calibrated=False, resource_needs.status='not_estimated', disease_risk.risk_score=None). Instead, estimate_yield() computes a screening vigour score adjusted for canopy coverage and NDWI extremes, get_agricultural_recommendation() prioritizes ground scouting in stressed zones, and Open-Meteo/Nominatim enrich regional context across Kharif, Rabi, and Zaid seasons.",
        "files": [
          "backend/yield_prediction.py",
          "backend/recommendations.py",
          "backend/deep_analysis.py"
        ],
        "subtitle": "Uncalibrated Screening Indicators & Regional Context",
        "title": "Scientifically Honest Decision-Support Guardrails"
      }
    ],
    "fileHighlights": [
      {
        "path": "backend/server.py",
        "purpose": "FastAPI API v3.0 server handling 6 endpoints, Planetary Computer STAC search, Rasterio polygon masking, spectral indices, and Base64 map generation (343 lines)."
      },
      {
        "path": "backend/stress_detection.py",
        "purpose": "Implements analyze_crop_health() with dynamic 1D K-Means (3 clusters) calibration and NDVI percentile summaries (98 lines)."
      },
      {
        "path": "backend/yield_prediction.py",
        "purpose": "Computes uncalibrated crop vigour indicator scores adjusted for vegetation coverage and mean NDWI (26 lines)."
      },
      {
        "path": "backend/recommendations.py",
        "purpose": "Stores INDIAN_STATES_AGRI_DATA for 6 states and generates scouting-focused inspection recommendations (22 lines)."
      },
      {
        "path": "backend/deep_analysis.py",
        "purpose": "Multi-factor agronomic suitability scoring engine combining season, Open-Meteo weather, soil type, and satellite vigour (107 lines)."
      },
      {
        "path": "frontend/src/components/MapSelector.jsx",
        "purpose": "Leaflet + Geoman map editor with Turf.js geodesic area validation (25,000 ha limit) and async job polling (113 lines)."
      },
      {
        "path": "frontend/src/components/Dashboard.jsx",
        "purpose": "Field screening report displaying vigour metrics, Recharts pie chart, NDVI summary, Base64 spectral maps, and print-to-PDF export (78 lines)."
      },
      {
        "path": "Dockerfile",
        "purpose": "Python 3.10-slim container installing GDAL/libgdal-dev and running Uvicorn on configurable port 7860 for Render and Hugging Face Spaces (27 lines)."
      }
    ],
    "apiHighlights": [
      "GET / \u2014 Health check returning AgroSight decision-support API v3.0 status",
      "POST /api/analyze-async \u2014 Queues Sentinel-2 STAC retrieval, Rasterio polygon masking, and K-Means analysis; returns UUID job_id",
      "GET /api/status/{job_id} \u2014 Polls background job state (queued/processing/completed/error) and evicts finished results on read",
      "POST /api/analyze-local \u2014 Multipart GeoTIFF upload (b04, b08) analyzed in-memory via rasterio.io.MemoryFile",
      "GET /api/weather \u2014 Fetches current temperature, relative humidity, precipitation, and wind speed from Open-Meteo",
      "GET /api/region-info \u2014 Returns Indian state soil and crop metadata from INDIAN_STATES_AGRI_DATA"
    ],
    "codeSnippet": {
      "caption": "Dynamic 1D K-Means clustering and midpoint threshold calibration over valid vegetation pixels",
      "code": "        veg_values = values[vegetation].reshape(-1, 1)\n        kmeans = KMeans(n_clusters=3, random_state=42, n_init=10).fit(veg_values)\n        \n        centers = kmeans.cluster_centers_.flatten()\n        sorted_indices = np.argsort(centers)\n        \n        low_center = centers[sorted_indices[0]]\n        med_center = centers[sorted_indices[1]]\n        high_center = centers[sorted_indices[2]]\n        \n        limits[\"stressed\"] = round(float((low_center + med_center) / 2), 3)\n        limits[\"healthy\"] = round(float((med_center + high_center) / 2), 3)\n        \n        stressed = vegetation & (values <= limits[\"stressed\"])\n        moderate = vegetation & (values > limits[\"stressed\"]) & (values <= limits[\"healthy\"])\n        healthy = vegetation & (values > limits[\"healthy\"])",
      "filename": "backend/stress_detection.py",
      "language": "python"
    },
    "relatedId": null,
    "extraDetails": "The API and UI internally brand the interface as AgroSight (FastAPI title 'AgroSight decision-support API' v3.0 in backend/server.py, header brand 'AgroSight' in frontend/src/App.jsx), while the repository, HTML title, and cloud deployments are named SmartAgro. backend/deep_analysis.py implements a 100-point agronomic suitability heuristic engine (run_deep_analysis) imported in backend/server.py, though process_area_job currently returns deep_analysis: None in the API payload. frontend/package.json lists jspdf and html2canvas, while Dashboard.jsx triggers PDF export via window.print() paired with @media print CSS rules in frontend/src/index.css. Generate_maps() produces 5 raster maps (rgb_map, ndvi_map, stress_map, ndwi_map, savi_map) and Dashboard.jsx displays 4 of them (excluding savi_map)."
  },
  {
    "id": "metro-route-finder",
    "index": 11,
    "repoName": "metro-route-finder-",
    "title": "Delhi Metro Pathfinder",
    "fullTitle": "Delhi Metro Route Finder",
    "tagline": "Classic C++14 BFS CLI & Zero-Dependency Interactive Delhi Metro Transit Web Dashboard",
    "category": "Real-Time & Systems",
    "status": "Live Web + C++ CLI",
    "accent": "#DC2626",
    "visualType": "metro-graph",
    "shortDesc": "Zero-dependency Delhi Metro pathfinder combining a C++14 BFS CLI, Dijkstra transfer-aware web router, interactive SVG map, and transit wallet.",
    "summary": "Delhi Metro Route Finder is a dual C++14 and vanilla web transit pathfinding suite modeling 136 Delhi Metro stations and 137 undirected track edges across 6 color-coded corridors (Blue + Vaishali branch, Yellow, Red, Green + branch, Violet, and Airport Express). The native C++ core (metro.cpp) ingests flat-file line sequences, tourist mappings, and smart card balances (paisa.txt) to run BFS shortest-hop routing, while the zero-dependency ES6 web application upgrades pathfinding to a transfer-penalized Dijkstra engine (router.js) with DMRC distance-slab fare estimation, a 1600x1120 interactive pan/pinch-zoom SVG map, a 24-landmark tourist guide, a HarshPay smart card simulator, and an in-browser retro C++ terminal emulator.",
    "chips": [
      "136 Stations",
      "0 npm Deps",
      "C++14 + SVG"
    ],
    "tech": [
      "C++14",
      "ES6 Modules",
      "SVG Map",
      "BFS / Dijkstra"
    ],
    "fullStack": [
      "C++14",
      "JavaScript (ES6 Modules)",
      "HTML5",
      "SVG",
      "CSS3",
      "Makefile"
    ],
    "github": "https://github.com/Harshkumar2306/metro-route-finder-",
    "live": "https://metro-route-finder-beige.vercel.app",
    "extraLinks": [],
    "deploymentTargets": [
      "Vercel (Static Web App)",
      "Local C++ CLI (Makefile with clang++ / g++)"
    ],
    "metrics": [
      {
        "label": "Mapped Stations",
        "note": "136 nodes in data.js SVG/graph; 138 entries in list.txt",
        "value": "136"
      },
      {
        "label": "Track Segments (Edges)",
        "note": "137 undirected edges across 8 line definitions / 6 colors in data.js",
        "value": "137"
      },
      {
        "label": "Tourist Landmarks",
        "note": "Heritage & transit sites in TOURIST_PLACES (data.js)",
        "value": "24"
      },
      {
        "label": "Runtime Dependencies",
        "note": "Pure vanilla ES6 Modules + C++14 STL (0 npm packages)",
        "value": "0"
      }
    ],
    "architectureMermaid": "graph LR\n  Data[\"data.js (136 Stations, 8 Line Segments)\"] --> Graph[\"router.js (MetroGraph Adjacency Map)\"]\n  Graph --> Solver[\"Dijkstra and Hop-Cost Pathfinding\"]\n  Solver --> Fare[\"DMRC Fare Slab and Itinerary Engine\"]\n  App[\"app.js UI Controller\"] --> Solver\n  App --> SVG[\"1600x1120 SVG Map (Pan and Pinch-Zoom)\"]\n  App --> Guide[\"Tourist Guide (24 Landmarks)\"]\n  App --> Wallet[\"HarshPay Smart Card Simulator\"]\n  App --> Term[\"Retro C++ Terminal Emulator\"]\n  Txt[\"Flat Files (list.txt, line txt, paisa.txt)\"] --> Cpp[\"metro.cpp (C++14 BFS CLI)\"]",
    "chartTitle": "STATION COUNT BY DELHI METRO LINE",
    "visualDataPoints": [
      {
        "label": "Blue Line (Main) Stations",
        "numeric": 43,
        "value": "43 stations"
      },
      {
        "label": "Yellow Line Stations",
        "numeric": 34,
        "value": "34 stations"
      },
      {
        "label": "Red Line Stations",
        "numeric": 21,
        "value": "21 stations"
      },
      {
        "label": "Violet Line Stations",
        "numeric": 16,
        "value": "16 stations"
      },
      {
        "label": "Green Line (Main) Stations",
        "numeric": 14,
        "value": "14 stations"
      },
      {
        "label": "Blue Branch (Vaishali) Stations",
        "numeric": 8,
        "value": "8 stations"
      },
      {
        "label": "Airport Express Stations",
        "numeric": 6,
        "value": "6 stations"
      }
    ],
    "pillars": [
      {
        "detail": "router.js builds an undirected MetroGraph from LINES in data.js using an adjacency Map and an edge-to-line lookup Map keyed by station pairs. Its findRoute() method runs Dijkstra's algorithm: in 'shortest' mode every hop has uniform cost 1 (equivalent to BFS hop minimization), while in 'min_interchange' mode switching lines adds a +5 penalty (total edge cost 6) to favor staying on the same corridor.",
        "files": [
          "router.js",
          "data.js"
        ],
        "subtitle": "MetroGraph & Transfer-Penalty Dijkstra",
        "title": "Dual-Mode Graph Pathfinding Engine"
      },
      {
        "detail": "router.js computes route distance at 1.3 km per inter-station hop, travel duration at 2 minutes per hop plus 4 minutes per interchange, and segments the reconstructed path into line legs with explicit transfer announcements. Token fares follow 6 distance slabs (\u20b910 up to 2 km through \u20b960 above 32 km), deriving a 10% HarshPay smart card discount and 20% off-peak fare.",
        "files": [
          "router.js",
          "app.js"
        ],
        "subtitle": "Distance-Slab Pricing & Segment Builder",
        "title": "DMRC Fare & Itinerary Engine"
      },
      {
        "detail": "app.js renders all 136 stations from STATION_COORDINATES onto a 1600x1120 SVG viewBox, distinguishing multi-line interchange hubs visually and orienting labels (-38\u00b0 diagonal vs. alternating left/right along the x=850 Yellow Line spine) to avoid collisions. Supports click-to-set origin/destination, hover tooltips, mouse drag panning, wheel zoom, and two-finger touch pinch-to-zoom.",
        "files": [
          "app.js",
          "data.js",
          "index.html",
          "style.css"
        ],
        "subtitle": "1600x1120 Schematic Canvas & Touch Gestures",
        "title": "Interactive SVG Transit Map"
      },
      {
        "detail": "metro.cpp implements the original C++14 terminal system built via Makefile (clang++ or g++ with -std=c++14 -O2 -Wall). It parses list.txt, 7 corridor files (blueline.txt, bluext.txt, yellowline.txt, redline.txt, greenline.txt, violetline.txt, orangeline.txt), tourplace.txt, and paisa.txt, runs unweighted BFS with parent-array stack reconstruction, and writes recharged balances back to paisa.txt. app.js mirrors this workflow in-browser via a 6-state terminal emulator alongside Tourist Guide and HarshPay tabs.",
        "files": [
          "metro.cpp",
          "Makefile",
          "app.js",
          "list.txt",
          "paisa.txt",
          "tourplace.txt"
        ],
        "subtitle": "Flat-File Graph Ingestion & In-Browser CLI Emulator",
        "title": "Native C++14 Core & Retro Terminal Emulator"
      }
    ],
    "fileHighlights": [
      {
        "path": "router.js",
        "purpose": "Implements MetroGraph adjacency list, edge-line lookup, Dijkstra shortest/min-interchange pathfinding, segment splitting, and DMRC fare slabs."
      },
      {
        "path": "data.js",
        "purpose": "Defines 8 metro line sequences across 6 color corridors, 136 normalized SVG station coordinates, 24 Delhi tourist landmarks, and 4 HarshPay smart card records."
      },
      {
        "path": "app.js",
        "purpose": "Frontend controller managing 4-tab UI, SVG map rendering, pan/wheel/pinch-zoom handlers, tourist search, HarshPay recharge, and the retro C++ terminal state machine."
      },
      {
        "path": "metro.cpp",
        "purpose": "Original C++14 CLI program loading flat-file station/line/card datasets, running BFS shortest-path traversal, and persisting smart card recharges to paisa.txt."
      },
      {
        "path": "index.html",
        "purpose": "Semantic 4-pane transit kiosk layout containing the journey planner sidebar, 1600x1120 SVG map canvas, tourist grid, HarshPay card UI, and terminal screen."
      },
      {
        "path": "style.css",
        "purpose": "1,702-line dark transit stylesheet with custom scrollbars, glowing route overlays, smart card styling, and responsive breakpoints at 1024px, 768px, and 480px."
      },
      {
        "path": "Makefile",
        "purpose": "Builds metro.cpp into the native metro binary using clang++ (with g++ fallback) and -std=c++14 -O2 -Wall flags."
      }
    ],
    "apiHighlights": [
      "Native CLI (./metro): Menu option 1 \u2014 BFS shortest-hop routing across list.txt and 7 *line.txt files",
      "Native CLI (./metro): Menu option 2 \u2014 Tourist monument to nearest station lookup from tourplace.txt",
      "Native CLI (./metro): Menu option 3 \u2014 Smart card balance recharge persisted directly to paisa.txt",
      "In-browser C++ Terminal Emulator: State machine (MENU -> ROUTE_SRC -> ROUTE_DEST / TOUR_INPUT / RECHARGE_ID -> RECHARGE_AMT)"
    ],
    "codeSnippet": {
      "caption": "Dijkstra relaxation with line-transfer penalty in router.js",
      "code": "      for (const edge of neighbors) {\n        const v = edge.node;\n        const line = edge.line;\n        \n        let cost = 1; // 1 station hop\n        if (mode === 'min_interchange') {\n          // If changing line, add a heavy penalty so pathfinder prefers staying on same line\n          if (currLine && currLine.id !== line.id) {\n            cost += 5; // transfer penalty\n          }\n        }\n\n        const alt = distances.get(u) + cost;\n        if (alt < distances.get(v)) {\n          distances.set(v, alt);\n          previous.set(v, u);\n          previousLine.set(v, line);\n          pq.push({ node: v, dist: alt, currentLine: line });\n        }\n      }",
      "filename": "router.js",
      "language": "javascript"
    },
    "relatedId": null,
    "extraDetails": "Note: list.txt contains 138 station entries (including Palam Vihar and Maruti Udyog), whereas the active line topology in data.js and the 7 *line.txt files connects 136 stations across 137 undirected edges. In app.js, showToast() invokes playBeep(), which is not defined in the file."
  },
  {
    "id": "axiom-v1",
    "index": 12,
    "repoName": "LLM2",
    "title": "Axiom v1 (114M)",
    "fullTitle": "Axiom AI (LLM2)",
    "tagline": "End-to-end 114M-parameter PyTorch transformer trained on 7.5B tokens with Hybrid RAG & SSE streaming",
    "category": "AI & LLMs",
    "status": "Live & Deployed",
    "accent": "#52525B",
    "visualType": "axiom-llm-v1",
    "shortDesc": "Custom 114M-parameter PyTorch GPT transformer trained on 7.5B tokens, paired with FAISS/DuckDuckGo Hybrid RAG and FastAPI SSE streaming.",
    "summary": "Axiom AI (LLM2) is a full-stack, from-scratch AI ecosystem centered on a 114,082,560-parameter autoregressive transformer built in raw PyTorch without Hugging Face `transformers`. Configured via `axiom_v1.0.yaml`, the 12-layer (`d_model=768`, `context_length=1024`) model combines Grouped-Query Attention (12 query heads to 4 KV heads, 3:1), Rotary Positional Embeddings (RoPE), RMSNorm, 4x GELU feed-forward blocks, FlashAttention (`F.scaled_dot_product_attention`), and weight-tied embeddings across a 50,261-token BPE vocabulary. Pre-trained on a 7.5B-token curriculum and aligned via Supervised Fine-Tuning (`sft_best.pt`), it is served by a FastAPI SSE backend (`POST /api/chat`) integrated with a FAISS + DuckDuckGo/Wikipedia Hybrid RAG engine, a React 19 + Vite glassmorphism UI, Docker packaging, and automated GitHub Actions CI/CD and 6-hour Hugging Face Spaces keep-alive monitoring.",
    "chips": [
      "114M Params",
      "7.5B Tokens",
      "24/24 Tests"
    ],
    "tech": [
      "PyTorch",
      "114M GPT",
      "FastAPI",
      "RAG"
    ],
    "fullStack": [
      "PyTorch",
      "FastAPI",
      "React 19",
      "Vite",
      "FAISS",
      "SentenceTransformers",
      "tiktoken",
      "Docker",
      "GitHub Actions"
    ],
    "github": "https://github.com/Harshkumar2306/LLM2",
    "live": "https://axiom0-gamma.vercel.app/",
    "extraLinks": [],
    "deploymentTargets": [
      "Vercel",
      "Hugging Face Spaces",
      "Docker",
      "GitHub Actions",
      "Local/CLI"
    ],
    "metrics": [
      {
        "label": "Model Parameters",
        "note": "12 layers, d_model=768, 12 Q / 4 KV heads (GQA 3:1), weight-tied LM head",
        "value": "114,082,560"
      },
      {
        "label": "Training Curriculum",
        "note": "7.5B pre-training tokens across 5 datasets + Phase 2 SFT (sft_best.pt)",
        "value": "7.5B Tokens"
      },
      {
        "label": "Vocabulary & Context",
        "note": "50,257 GPT-2 BPE + 4 Axiom special chat tokens; 1,024-token context window",
        "value": "50,261 / 1,024"
      },
      {
        "label": "Automated Test Suite",
        "note": "7 pytest modules testing GQA, FlashAttention, checkpoints, trainer & generation",
        "value": "24 / 24 Tests"
      }
    ],
    "architectureMermaid": "graph TD\n    UI[\"React 19 + Vite UI (App.jsx)\"] -->|\"POST /api/chat + Mode\"| API[\"FastAPI Server (main.py)\"]\n    API -->|\"mode: local\"| Local[\"LocalRetriever (FAISS + MiniLM-L6-v2)\"]\n    API -->|\"mode: web\"| Web[\"WebRetriever (DDGS + Wikipedia Fallback)\"]\n    Local --> Hybrid[\"HybridRetriever (Interleaved Top-K)\"]\n    Web --> Hybrid\n    Hybrid -->|\"Injected Context + Citations\"| Prompt[\"Chat Template + BPE Tokenizer (50,261 Vocab)\"]\n    Prompt --> Model[\"Axiom-114M GPT (GQA 3:1, RoPE, RMSNorm)\"]\n    Model -->|\"Top-K=50 SSE Token Stream\"| UI\n    Cron[\"GitHub Actions 6h Cron (keep_alive.py)\"] -.->|\"Heartbeat & Restart API\"| API",
    "chartTitle": "PRETRAINING DATASET MIX (7.5B TOKENS)",
    "visualDataPoints": [
      {
        "label": "FineWeb-Edu (55%)",
        "numeric": 55,
        "value": "4.125B tokens"
      },
      {
        "label": "StarCoder Cleaned (20%)",
        "numeric": 20,
        "value": "1.500B tokens"
      },
      {
        "label": "Wikipedia EN (10%)",
        "numeric": 10,
        "value": "0.750B tokens"
      },
      {
        "label": "OpenOrca (10%)",
        "numeric": 10,
        "value": "0.750B tokens"
      },
      {
        "label": "MiniPile Books (5%)",
        "numeric": 5,
        "value": "0.375B tokens"
      }
    ],
    "pillars": [
      {
        "detail": "Implemented from raw PyTorch tensors without Hugging Face transformers in `axiom_model/models/`. The production `axiom_v1.0.yaml` blueprint configures 12 Pre-Norm decoder `Block` layers (`d_model=768`, `context_length=1024`), Grouped-Query Attention with 12 query heads and 4 KV heads (3:1 `repeat_interleave` sharing), complex-plane Rotary Positional Embeddings (`precompute_freqs_cis` / `apply_rotary_emb` stored as `freqs_cis_real` for `DataParallel` safety), `RMSNorm` (`rsqrt` without mean centering), a 4x tanh-GELU `FeedForward` network (with `SwiGLU` 8/3 expansion also implemented in `ffn.py`), FlashAttention via `F.scaled_dot_product_attention` alongside an exact `_manual_attention` path, residual projection scaling (`(2 * n_layers) ** -0.5`), and weight tying between `embeddings.wte.weight` and `lm_head.weight` totaling 114,082,560 parameters.",
        "files": [
          "axiom_model/models/model.py",
          "axiom_model/models/attention.py",
          "axiom_model/models/block.py",
          "axiom_model/models/ffn.py",
          "axiom_model/models/rms_norm.py",
          "axiom_model/configs/phase2/axiom_v1.0.yaml"
        ],
        "subtitle": "GQA 3:1, RoPE, RMSNorm, FlashAttention & Weight Tying",
        "title": "Custom 114M PyTorch Transformer Architecture"
      },
      {
        "detail": "Phase 1 pre-trained across a 7.5B-token mixture (55% FineWeb-Edu, 20% StarCoder Cleaned, 10% Wikipedia, 10% OpenOrca, 5% MiniPile Books), followed by Phase 2 Supervised Fine-Tuning (`train_sft.py`) using `np.memmap` token/label buffers, mixed-precision `autocast`/`GradScaler`, early stopping (`patience=5`), and vocabulary expansion (`expand_embeddings`) initializing 4 Axiom chat tokens (`<|system|>`, `<|user|>`, `<|assistant|>`, `<|end|>`, vocab 50,257 -> 50,261) from the GPT-2 `<|endoftext|>` vector. Training orchestration in `trainer.py` integrates `ConfigLoader` hierarchical YAML inheritance with SHA-256 config fingerprinting and atomic `.tmp` checkpoint recovery.",
        "files": [
          "axiom_model/scripts/train_sft.py",
          "axiom_model/trainer/trainer.py",
          "axiom_model/utils/config_loader.py",
          "axiom_model/tokenizer/tokenizer.py"
        ],
        "subtitle": "7.5B Pre-Training + SFT Vocab Expansion & Fault-Tolerant Trainer",
        "title": "Two-Phase Training & Reproducibility Pipeline"
      },
      {
        "detail": "Augments the 114M model weights at inference time via four selectable retrieval modes (`none`, `local`, `web`, `hybrid`). `build_vector_db.py` chunks `.txt`, `.md`, and `.pdf` (`PyPDF2`) documents into 500-word overlapping windows, embeds them with `sentence-transformers/all-MiniLM-L6-v2`, L2-normalizes vectors, and stores them in a `faiss.IndexFlatIP` index (`vector.index` + `meta.json`). `LocalRetriever` enforces a `min_similarity=0.3` threshold; `WebRetriever` runs `DDGS().text()` inside a `ThreadPoolExecutor` with a 2.0s timeout and falls back to `wikipedia` summaries; `HybridRetriever` interleaves local and web chunks up to `top_k=4` before `build_rag_prompt` injects them into the `<|system|>` prompt.",
        "files": [
          "axiom_model/scripts/build_vector_db.py",
          "axiom_model/scripts/retrievers/local.py",
          "axiom_model/scripts/retrievers/web.py",
          "axiom_model/scripts/retrievers/hybrid.py"
        ],
        "subtitle": "FAISS Cosine Search, Live DuckDuckGo + Wikipedia Fallback & Interleaved Fusion",
        "title": "Hybrid Brain Retrieval-Augmented Generation (RAG)"
      },
      {
        "detail": "`axiom_web/backend/main.py` loads `sft_best.pt` and `axiom_v1.0.yaml` on FastAPI startup onto `cuda`, `mps`, or `cpu`, caching retrievers globally across requests. `POST /api/chat` returns a `StreamingResponse` (`text/event-stream`) that first emits retrieved `sources`, then streams token-by-token `chunk` events using temperature scaling and top-k (`k=50`) multinomial sampling until `<|end|>` or `max_tokens`. The React 19 + Vite frontend (`App.jsx`, `index.css`) parses the `ReadableStream` via `TextDecoder`, renders streaming Markdown (`react-markdown`) and clickable source pills, and uses `100dvh` mobile-first glassmorphism layout.",
        "files": [
          "axiom_web/backend/main.py",
          "axiom_web/frontend/src/App.jsx",
          "axiom_web/frontend/src/index.css",
          "axiom_web/frontend/package.json"
        ],
        "subtitle": "FastAPI Event-Stream Generation & React 19 Glassmorphism Client",
        "title": "Real-Time SSE Streaming Backend & Frontend"
      },
      {
        "detail": "Containerized with Python 3.11-slim `Dockerfile` exposing FastAPI/Uvicorn on port 8000, with Git LFS tracking `sft_best.pt` (~506 MB) and `.index` artifacts. `.github/workflows/sync_to_hf.yml` pushes `main` directly to Hugging Face Spaces (`harsh0o23/smart-agro-api`), while `.github/workflows/keep_alive.yml` runs `keep_alive.py` every 6 hours (`0 */6 * * *`) to inspect Space runtime stages via the HF Spaces API, trigger authenticated restarts if `SLEEPING`/`STOPPED`/`RUNTIME_ERROR`, and ping `/docs` to prevent cold sleep.",
        "files": [
          "Dockerfile",
          ".github/workflows/sync_to_hf.yml",
          ".github/workflows/keep_alive.yml",
          "axiom_model/scripts/keep_alive.py",
          ".gitattributes"
        ],
        "subtitle": "Docker Containerization, HF Spaces CI/CD & 6-Hour Keep-Alive Heartbeat",
        "title": "Automated Cloud Deployment & 24/7 Resilience"
      }
    ],
    "fileHighlights": [
      {
        "path": "axiom_model/models/model.py",
        "purpose": "Top-level GPT transformer assembling GPTEmbeddings, 12 decoder blocks, final RMSNorm, weight-tied LM head, and autoregressive top-k generation."
      },
      {
        "path": "axiom_model/models/attention.py",
        "purpose": "CausalSelfAttention implementing Grouped-Query Attention (12 Q / 4 KV heads), complex-plane RoPE rotations, FlashAttention, and manual attention."
      },
      {
        "path": "axiom_model/configs/phase2/axiom_v1.0.yaml",
        "purpose": "Production 114M model blueprint specifying d_model=768, n_layers=12, n_heads=12, n_kv_heads=4, RoPE, RMSNorm, and standard 4x GELU FFN."
      },
      {
        "path": "axiom_model/scripts/train_sft.py",
        "purpose": "Phase 2 Supervised Fine-Tuning pipeline with memmap datasets, AMP mixed precision, early stopping, and chat-token embedding expansion."
      },
      {
        "path": "axiom_model/scripts/retrievers/web.py",
        "purpose": "Thread-safe DuckDuckGo search retriever with 2s timeout, optional Reddit filter, and automatic Wikipedia summary fallback."
      },
      {
        "path": "axiom_web/backend/main.py",
        "purpose": "FastAPI server loading sft_best.pt and serving real-time SSE token and source streams at POST /api/chat."
      },
      {
        "path": "axiom_web/frontend/src/App.jsx",
        "purpose": "React 19 chat dashboard with RAG mode selector, ReadableStream SSE consumer, Markdown rendering, and source citation pills."
      }
    ],
    "apiHighlights": [
      "POST /api/chat (FastAPI SSE token & citation streaming supporting mode: none | local | web | hybrid)",
      "uvicorn axiom_web.backend.main:app --host 0.0.0.0 --port 8000",
      "python axiom_model/scripts/build_vector_db.py --docs_dir <dir> --out_dir experiments/rag_db",
      "python axiom_model/scripts/train_sft.py --checkpoint <best.pt> --yaml axiom_model/configs/phase2/axiom_v1.0.yaml",
      "pytest axiom_model/tests -v"
    ],
    "codeSnippet": {
      "filename": "axiom_model/models/model.py",
      "language": "python",
      "caption": "Weight-tied GPT decoder combining RMSNorm final scaling with residual-scaled Gaussian initialization.",
      "code": "class GPT(nn.Module):\n    def __init__(self, config: GPTConfig):\n        super().__init__()\n        self.config = config\n        self.embeddings = GPTEmbeddings(config)\n        self.blocks = nn.ModuleList([Block(config) for _ in range(config.n_layers)])\n        self.ln_f = RMSNorm(config.d_model) if config.norm_type == \"rms_norm\" else nn.LayerNorm(config.d_model, bias=config.bias)\n        self.lm_head = nn.Linear(config.d_model, config.vocab_size, bias=False)\n        # Weight tying cuts ~30% params & enforces embedding/prediction symmetry\n        self.lm_head.weight = self.embeddings.wte.weight\n        self.apply(self._init_weights)\n\n    def _init_weights(self, module):\n        if isinstance(module, nn.Linear):\n            std = 0.02 * ((2 * self.config.n_layers) ** -0.5 if hasattr(module, 'RESIDUAL_SCALE_INIT') else 1.0)\n            torch.nn.init.normal_(module.weight, mean=0.0, std=std)"
    },
    "relatedId": "axiom-v2",
    "extraDetails": "Notably, while `ffn.py` and `enums.py` implement both `standard` (4x GELU) and `swiglu` (8/3 hidden dim) FFN variants and `gpt_config.py` supports `absolute` or `rope` positions, the production `axiom_model/configs/phase2/axiom_v1.0.yaml` checkpoint config explicitly uses `ffn_type: standard`, `attention_type: gqa` (`n_kv_heads: 4`), `position_type: rope`, `norm_type: rms_norm`, and inherits `context_length: 1024` from `base.yaml`. A 24-test `pytest` suite (`axiom_model/tests/`) validates attention causality, manual-vs-FlashAttention equivalence, weight tying, residual initialization scaling, atomic checkpoint corruption recovery, config fingerprint mismatch detection, and deterministic evaluation."
  }
];

export function getProjectById(id: string): ProjectData | undefined {
  return PROJECTS.find((p) => p.id === id);
}

export function getAdjacentProjects(id: string): { prev: ProjectData; next: ProjectData } {
  const idx = PROJECTS.findIndex((p) => p.id === id);
  const safeIdx = idx === -1 ? 0 : idx;
  return {
    prev: PROJECTS[(safeIdx - 1 + PROJECTS.length) % PROJECTS.length],
    next: PROJECTS[(safeIdx + 1) % PROJECTS.length],
  };
}
