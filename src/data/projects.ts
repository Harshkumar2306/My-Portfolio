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
    "fullTitle": "Axiom V2 \u2014 Custom AI Language Model & Search Assistant",
    "tagline": "An AI assistant whose brain I built and trained from scratch \u2014 plus document search and live web answers.",
    "category": "AI & LLMs",
    "status": "Deployed",
    "accent": "#7C68C9",
    "visualType": "axiom-llm-v2",
    "shortDesc": "From-scratch 476M-parameter PyTorch LLM with GQA, RoPE, SwiGLU, hybrid FAISS+BM25 RAG, live web search, and SSE chat UI.",
    "summary": "Most AI apps simply plug into ChatGPT or Gemini. Axiom V2 goes much deeper: I designed and trained my own 476-million-parameter language model from the ground up using PyTorch, without borrowing any pretrained model weights. On top of that brain, I built a complete web assistant that can read uploaded PDFs or notes, search the live internet for fresh facts, cite its sources, and stream replies word-by-word just like modern AI chat apps.",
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
        "label": "Model Size",
        "value": "476M",
        "note": "476 million learned weights \u2014 built and trained from zero, no pretrained shortcuts."
      },
      {
        "label": "Reading Volume",
        "value": "4.5B words",
        "note": "Trained on 4.5 billion tokens of educational guides, code, science, and reference text."
      },
      {
        "label": "Memory Window",
        "value": "2,048 tokens",
        "note": "Reads roughly 1,500 words of conversation and retrieved documents at once."
      },
      {
        "label": "Built-in Modes",
        "value": "Chat + Docs + Web",
        "note": "Works as a standalone AI, answers from your uploaded files, or searches the live web."
      }
    ],
    "architectureMermaid": "graph TD\n    UI[\"React 18 + Vite SPA (SSE Client)\"] -->|\"POST /chat (JSON)\"| API[\"FastAPI Server (app.py)\"]\n    UI -->|\"POST /rag/upload\"| RAG[\"Hybrid RAG Engine (FAISS + BM25 + RRF)\"]\n    API -->|\"web_search=true\"| WEB[\"Async Web Search (DDGS + Wiki + httpx Scrape)\"]\n    API -->|\"rag_search=true\"| RAG\n    WEB -->|\"SentenceTransformer Rerank\"| CTX[\"Grounded System Context + Citations\"]\n    RAG -->|\"Top-K RRF Chunks\"| CTX\n    CTX -->|\"ChatML Prompt\"| INF[\"KV-Cache Inference (generate.py)\"]\n    INF -->|\"24x Transformer Blocks (GQA + RoPE + SwiGLU)\"| CORE[\"AxiomV2 476M Core (PyTorch)\"]\n    INF -->|\"SSE Tokens + __AXIOM_SOURCES__\"| UI",
    "chartTitle": "WHAT THE AI LEARNED FROM (4.5B TOKENS)",
    "visualDataPoints": [
      {
        "label": "Educational Articles & Guides",
        "numeric": 55,
        "value": "55%"
      },
      {
        "label": "Programming & Code Examples",
        "numeric": 27,
        "value": "27%"
      },
      {
        "label": "Encyclopedic Facts",
        "numeric": 10,
        "value": "10%"
      },
      {
        "label": "Science & Research Papers",
        "numeric": 5,
        "value": "5%"
      },
      {
        "label": "Everyday Conversation & Grammar",
        "numeric": 3,
        "value": "3%"
      }
    ],
    "pillars": [
      {
        "title": "A Language Model Built From Scratch",
        "subtitle": "Modern Transformer design in plain PyTorch",
        "detail": "Instead of wrapping an existing model, I wrote the neural network layer by layer \u2014 24 deep processing blocks using modern speed and memory upgrades like smart shared attention (so it stays fast while remembering context), position-aware attention (so word order stays sharp over long passages), and smoother gating layers that help the model learn richer concepts without needing massive hardware.",
        "files": [
          "model.py",
          "attention.py",
          "ffn.py"
        ]
      },
      {
        "title": "Reliable Multi-GPU Training Pipeline",
        "subtitle": "Built to survive long runs & restarts",
        "detail": "Training a model this size takes tens of thousands of steps. I split the workload across two GPUs in parallel and packed 18 GB of cleaned training text so it streams straight off disk without eating up RAM. Automatic checkpoints save progress every few steps, meaning any pause or disconnect resumes right where it left off.",
        "files": [
          "trainer.py",
          "checkpoint.py",
          "01_stream_and_pack.py"
        ]
      },
      {
        "title": "Document Memory & Live Web Search",
        "subtitle": "Grounded answers with real citations",
        "detail": "Small language models cannot memorize the entire internet \u2014 and guessing leads to made-up answers. To solve that, Axiom V2 lets you upload your own documents and combines two search methods: keyword matching (great for exact names and terms) plus meaning-based search (great for ideas). When a question needs current facts, it searches the web and cites the sources it used.",
        "files": [
          "rag_engine.py",
          "app.py"
        ]
      },
      {
        "title": "Fast, Word-by-Word Chat Experience",
        "subtitle": "Clean React interface connected to FastAPI",
        "detail": "Nobody wants to stare at a blank screen waiting for a full paragraph. The backend streams each word to the browser the moment the model generates it, while the React interface lets you switch search modes, upload files, delete old documents, and inspect citations seamlessly.",
        "files": [
          "app.py",
          "Axiom Web/ui"
        ]
      }
    ],
    "fileHighlights": [
      {
        "path": "Axiom Model/axiom_model/core/model.py",
        "purpose": "Defines the complete 24-layer language model from input embeddings to text predictions."
      },
      {
        "path": "Axiom Model/axiom_model/core/attention.py",
        "purpose": "Handles how the model pays attention to earlier words while saving memory."
      },
      {
        "path": "Axiom Model/axiom_model/training/trainer.py",
        "purpose": "Runs the multi-GPU training loop, tracks progress, and saves safe checkpoints."
      },
      {
        "path": "Axiom Model/rag_engine.py",
        "purpose": "Splits uploaded files into searchable chunks and finds the most relevant passages."
      },
      {
        "path": "Axiom Model/app.py",
        "purpose": "The FastAPI server powering chat streaming, file uploads, and live web lookup."
      },
      {
        "path": "Axiom Web/ui/",
        "purpose": "The clean React web app where users chat, upload documents, and browse citations."
      }
    ],
    "apiHighlights": [
      "Ask questions in chat with live word-by-word replies and optional source citations",
      "Turn web search on or off when you need up-to-date answers from the internet",
      "Upload PDFs or text files so Axiom answers directly from your own notes",
      "View and remove uploaded documents from the built-in memory store at any time",
      "Health check endpoint so the web app knows when the AI server is awake and ready"
    ],
    "codeSnippet": {
      "caption": "The core building block of Axiom V2: assembling the 24-layer neural network that turns input text into predicted next words.",
      "code": "class TransformerBlock(nn.Module):\n    def __init__(self, dim: int, n_heads: int, n_kv_heads: int, multiple_of: int, norm_eps: float):\n        super().__init__()\n        self.n_heads = n_heads\n        self.dim = dim\n        self.attention = Attention(dim, n_heads, n_kv_heads)\n        self.feed_forward = SwiGLU(dim=dim, hidden_dim=4 * dim, multiple_of=multiple_of)\n        self.attention_norm = RMSNorm(dim, eps=norm_eps)\n        self.ffn_norm = RMSNorm(dim, eps=norm_eps)\n\n    def forward(self, x: torch.Tensor, freqs_cis: torch.Tensor, kv_cache=None, attn_mask: torch.Tensor = None):\n        attn_out, new_kv_cache = self.attention(self.attention_norm(x), freqs_cis, kv_cache, attn_mask=attn_mask)\n        h = x + attn_out\n        out = h + self.feed_forward(self.ffn_norm(h))\n        return out, new_kv_cache",
      "filename": "Axiom Model/axiom_model/core/model.py",
      "language": "python"
    },
    "relatedId": "axiom-v1",
    "extraDetails": "Axiom V2 is the direct evolution of Axiom v1 (114M). Scaling from 114M to 476M parameters \u2014 and upgrading to a modern attention design, better dataset mix, and combined document + web search \u2014 turned a great learning experiment into a much more capable, practical AI assistant."
  },
  {
    "id": "harshpay",
    "index": 2,
    "repoName": "Harsh-Pay-App",
    "title": "HarshPay",
    "fullTitle": "HarshPay \u2014 Offline-First Peer-to-Peer Payment App",
    "tagline": "A mobile wallet that lets you send and receive money even when you have zero internet signal.",
    "category": "Full-Stack & FinTech",
    "status": "Mobile App \u00b7 APK",
    "accent": "#0D9488",
    "visualType": "offline-escrow",
    "shortDesc": "Flutter payment app supporting offline QR and Nearby radio transfers, Hive persistence, and two-way cloud escrow sync.",
    "summary": "Normal payment apps stop working the moment your Wi-Fi or mobile data drops \u2014 in subways, rural areas, or crowded events. HarshPay solves that problem. Built with Flutter, it lets two phones exchange money directly using QR codes or short-range Bluetooth / Wi-Fi Direct, keeps a safe record on both phones, and automatically settles every payment with the Harsh Bank cloud server as soon as either phone gets back online.",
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
        "label": "Works Offline",
        "value": "QR + Radio",
        "note": "Send money face-to-face using QR codes or direct phone-to-phone radio \u2014 no internet needed."
      },
      {
        "label": "Safety Checks",
        "value": "6 Checks",
        "note": "Every offline payment is verified against tampering, duplicates, and expiry before acceptance."
      },
      {
        "label": "Claim Window",
        "value": "24 Hours",
        "note": "Offline payments stay safely locked and settle automatically once a phone reconnects."
      },
      {
        "label": "Auto-Sync",
        "value": "Every 3 sec",
        "note": "Quietly checks for internet and uploads pending payments in the background without user effort."
      }
    ],
    "architectureMermaid": "graph TD\n    Sync[\"AppSyncScreen (/sync)\"] -->|\"appSyncId lookup\"| API[\"Harsh Bank API (harsh-bank.vercel.app/api)\"]\n    Home[\"HomeScreen & Nav (/home)\"] -->|\"Reads & listens\"| Hive[\"Hive Local Vault (wallet, transactions, notifications)\"]\n    Home -->|\"3s poll & 2s debounce\"| Client[\"Dio ApiClient (15s timeout)\"]\n    Client -->|\"/api/sync/wallet & /api/sync/transactions\"| API\n    Client -->|\"/api/pay/online & /api/wallet/transfer-offline\"| API\n    QR[\"QRScannerScreen & ReceiveMoneyScreen\"] -->|\"harshpay://offline & success QR\"| Hive\n    Radio[\"RadioTransferScreen & NearbyTransferService\"] -->|\"Nearby P2P_STAR (BLE & Wi-Fi Direct)\"| Hive\n    API -->|\"Escrow settlement & auth\"| Cloud[\"Harsh-Bank (Next.js, MongoDB Atlas, Clerk)\"]",
    "chartTitle": "HOW THE MOBILE APP IS STRUCTURED",
    "visualDataPoints": [
      {
        "label": "App Screens & Flows",
        "numeric": 7,
        "value": "7 screens"
      },
      {
        "label": "Offline Security Checks",
        "numeric": 6,
        "value": "6 checks"
      },
      {
        "label": "Cloud Sync Actions",
        "numeric": 4,
        "value": "4 endpoints"
      },
      {
        "label": "On-Device Storage Vaults",
        "numeric": 3,
        "value": "3 vaults"
      }
    ],
    "pillars": [
      {
        "title": "Pay Without Internet",
        "subtitle": "Two offline transfer methods built in",
        "detail": "When there is no signal, users can pay in two ways: scan a signed QR payment code with their camera, or send the payment directly between nearby Android phones using Bluetooth / Wi-Fi Direct. Both methods work completely off the grid.",
        "files": [
          "nearby_service.dart",
          "qr_payment_screen.dart"
        ]
      },
      {
        "title": "Built to Prevent Double-Spending",
        "subtitle": "Locked escrow protects both sides",
        "detail": "The biggest danger with offline money is someone trying to spend the same balance twice. HarshPay prevents that by moving offline funds into a separate locked wallet balance ahead of time, tagging every payment with a unique ID, and running six security checks before accepting or settling a transfer.",
        "files": [
          "offline_wallet.dart",
          "offline_transaction.dart"
        ]
      },
      {
        "title": "Automatic Background Sync",
        "subtitle": "Settle smoothly once you are back online",
        "detail": "Transactions are saved immediately on your phone so nothing is ever lost if the app closes. The moment your phone reconnects to mobile data or Wi-Fi, the background sync service wakes up, sends the receipts to Harsh Bank, and updates both balances automatically.",
        "files": [
          "home_screen.dart",
          "api_client.dart"
        ]
      },
      {
        "title": "Clean Wallet Experience",
        "subtitle": "Online & offline balances kept separate and clear",
        "detail": "Your regular online balance and your offline travel vault are clearly separated so you always know how much you can spend without signal. When online, the app behaves like a modern instant payment app with clean transaction history and quick transfers.",
        "files": [
          "app_router.dart",
          "home_screen.dart"
        ]
      }
    ],
    "fileHighlights": [
      {
        "path": "lib/features/payments/services/nearby_service.dart",
        "purpose": "Connects two nearby Android phones directly using Bluetooth and Wi-Fi Direct."
      },
      {
        "path": "lib/core/db/hive_setup.dart",
        "purpose": "Sets up fast on-device storage so balances and receipts persist even offline."
      },
      {
        "path": "lib/core/network/api_client.dart",
        "purpose": "Talks securely with the Harsh Bank cloud server whenever internet is available."
      },
      {
        "path": "lib/core/utils/app_router.dart",
        "purpose": "Manages navigation smoothly across all seven app screens."
      },
      {
        "path": "lib/features/home/",
        "purpose": "Main dashboard showing balances, vault controls, history, and background sync."
      }
    ],
    "apiHighlights": [
      "Sync your live profile and wallet balance whenever the phone comes online",
      "Upload offline payment receipts to settle both the sender and receiver safely",
      "Move money between your online wallet and your offline spending vault",
      "Send instant online payments when connected to the internet",
      "Download the installable Android APK directly from GitHub Releases"
    ],
    "codeSnippet": {
      "caption": "How two nearby phones discover each other and connect directly over Bluetooth / Wi-Fi Direct without any internet connection.",
      "code": "    // TWO-WAY ESCROW: Do NOT deduct locally!\n    final txId = const Uuid().v4();\n    final senderId = wallet.clerkId;\n    final now = DateTime.now().millisecondsSinceEpoch;\n    final encodedTxId = '$txId::$receiverId::$senderId';\n\n    // 2. Save offline transaction\n    final tx = OfflineTransaction(\n      txId: encodedTxId,\n      type: 'debit',\n      amount: amount,\n      title: 'Radio transfer to $targetName',\n      timestamp: now,\n      isSynced: false,\n    );\n    await HiveSetup.saveTransaction(tx);",
      "filename": "lib/features/payments/services/nearby_service.dart",
      "language": "dart"
    },
    "relatedId": "harsh-bank",
    "extraDetails": "HarshPay is the mobile app half of the ecosystem \u2014 it connects directly to Harsh Bank, the companion web dashboard and cloud ledger that verifies and settles every offline transfer."
  },
  {
    "id": "harsh-bank",
    "index": 3,
    "repoName": "Harsh-Bank",
    "title": "Harsh Bank",
    "fullTitle": "Harsh Bank \u2014 Cloud Ledger & Web Banking Portal",
    "tagline": "The online bank behind HarshPay that keeps accounts, balances, and offline receipts in sync.",
    "category": "Full-Stack & FinTech",
    "status": "Production",
    "accent": "#2563EB",
    "visualType": "bank-ledger",
    "shortDesc": "Cloud ledger and web banking portal powering Harsh Pay with atomic offline escrow reconciliation and online UPI APIs.",
    "summary": "Every offline payment app still needs a trustworthy home base once phones reconnect. Harsh Bank is that cloud ledger and web portal. Built with Next.js 16, MongoDB, and Clerk authentication, it creates user accounts, tracks regular and offline vault balances, verifies both sides of every offline receipt so nobody can cheat the system, and gives users a clean browser dashboard to review every transaction.",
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
        "label": "Starting Balance",
        "value": "\u20b910,000",
        "note": "Every new account starts with a demo balance so anyone can test transfers immediately."
      },
      {
        "label": "Settlement Window",
        "value": "24 Hours",
        "note": "Pending offline transfers have a 24-hour window to confirm and settle cleanly."
      },
      {
        "label": "Data Collections",
        "value": "3 Core Tables",
        "note": "Simple, clean database design covering Users, Wallets, and Transactions."
      },
      {
        "label": "Core APIs",
        "value": "5 Endpoints",
        "note": "Handles wallet sync, offline settlement, vault moves, online payments, and resets."
      }
    ],
    "architectureMermaid": "graph TD\n    Clerk[\"Clerk Auth and Middleware\"] --> WebUI[\"Web Dashboard (DashboardUI)\"]\n    WebUI --> Actions[\"Server Actions (syncUserAndGetWallet)\"]\n    Actions --> Mongo[(\"MongoDB Atlas (User, Wallet, Transaction)\")]\n    Mobile[\"Harsh Pay Flutter App (Hive Vault)\"] -->|\"Pair via appSyncId\"| SyncWallet[\"POST /api/sync/wallet\"]\n    Mobile -->|\"Upload Offline Proofs\"| SyncTx[\"POST /api/sync/transactions\"]\n    Mobile -->|\"Instant Online Pay\"| PayOnline[\"POST /api/pay/online\"]\n    Mobile -->|\"Allocate Offline Funds\"| VaultTransfer[\"POST /api/wallet/transfer-offline\"]\n    SyncWallet --> Mongo\n    SyncTx -->|\"Match and Settle Escrow\"| Mongo\n    PayOnline --> Mongo\n    VaultTransfer --> Mongo",
    "chartTitle": "HOW HARSH BANK IS ORGANIZED",
    "visualDataPoints": [
      {
        "label": "Backend API Routes",
        "numeric": 5,
        "value": "5 routes"
      },
      {
        "label": "Database Tables (User / Wallet / Tx)",
        "numeric": 3,
        "value": "3 models"
      },
      {
        "label": "Web Dashboard Pages",
        "numeric": 3,
        "value": "3 pages"
      },
      {
        "label": "Two-Way Receipt Verification",
        "numeric": 2,
        "value": "Sender + Receiver"
      }
    ],
    "pillars": [
      {
        "title": "Two-Way Offline Settlement",
        "subtitle": "Matches both sender and receiver receipts",
        "detail": "When two people pay offline, each phone stores its own copy of the receipt. When they reconnect, Harsh Bank matches both copies using a unique transaction ID. Only verified, non-expired transfers are finalized \u2014 preventing fake receipts or double spending.",
        "files": [
          "src/app/api/sync/transactions/route.ts"
        ]
      },
      {
        "title": "Separate Online & Offline Vaults",
        "subtitle": "Keeps offline spending safe and predictable",
        "detail": "Instead of exposing a user's entire bank balance to offline transfers, Harsh Bank tracks a dedicated offline vault alongside the main balance. Moving money between the two is instant when connected and protects the rest of the account.",
        "files": [
          "src/models/Wallet.ts",
          "src/app/api/wallet/transfer-offline/route.ts"
        ]
      },
      {
        "title": "Secure Login & Instant Account Setup",
        "subtitle": "Powered by Clerk authentication",
        "detail": "Signing in with Clerk automatically sets up a linked user profile, starting wallet, and transaction history in MongoDB. Every web dashboard page and sensitive API route checks who is signed in before touching any balance.",
        "files": [
          "src/middleware.ts",
          "src/lib/actions.ts"
        ]
      },
      {
        "title": "Built as the Brain for HarshPay",
        "subtitle": "One backend serving both web and mobile",
        "detail": "The web dashboard gives you an easy big-screen view of spending charts, recent activity, and balances \u2014 while the same server powers the Flutter mobile app in real time.",
        "files": [
          "src/components/DashboardUI.tsx",
          "src/app/page.tsx"
        ]
      }
    ],
    "fileHighlights": [
      {
        "path": "src/app/api/sync/transactions/route.ts",
        "purpose": "Verifies and settles offline receipts uploaded by HarshPay phones."
      },
      {
        "path": "src/app/api/sync/wallet/route.ts",
        "purpose": "Returns up-to-date user account details and wallet balances."
      },
      {
        "path": "src/app/api/pay/online/route.ts",
        "purpose": "Handles instant online transfers when users have internet."
      },
      {
        "path": "src/models/Wallet.ts",
        "purpose": "Stores both online balance and locked offline vault amounts."
      },
      {
        "path": "src/components/DashboardUI.tsx",
        "purpose": "Interactive web banking dashboard with charts and payment history."
      }
    ],
    "apiHighlights": [
      "Sync profile details and current online/offline balances for the mobile app",
      "Submit and reconcile offline transfer receipts from both phones safely",
      "Move funds between your main online balance and your offline travel vault",
      "Process instant online peer-to-peer payments between signed-in users",
      "Clean sandbox helper to reset demo accounts during testing"
    ],
    "codeSnippet": {
      "caption": "Matching sender and receiver offline payment receipts so balances only update when a transaction is genuinely verified.",
      "code": "          const amountMatch = matchingDebit.amount === amount;\n          const senderMatch = !encodedSenderId || !matchingDebit.senderId || matchingDebit.senderId === encodedSenderId;\n          const receiverMatch = !intendedReceiverId || !matchingDebit.receiverId || matchingDebit.receiverId === clerkId;\n\n          // TIMESTAMP CHECK: Must be within 24 hours of each other\n          let timestampValid = true;\n          if (matchingDebit.timestamp && txTimestamp) {\n            const timeDiff = Math.abs(new Date(matchingDebit.timestamp).getTime() - txTimestamp.getTime());\n            timestampValid = timeDiff < 24 * 60 * 60 * 1000; // 24 hours\n          }",
      "filename": "src/app/api/sync/transactions/route.ts",
      "language": "typescript"
    },
    "relatedId": "harshpay",
    "extraDetails": "Paired directly with HarshPay (the Flutter mobile app). Together they form a complete end-to-end payment system covering both connected banking and zero-internet peer-to-peer transfers."
  },
  {
    "id": "loan-performance-intelligence-engine",
    "index": 4,
    "repoName": "Loan-Performance-Intelligence-Engine",
    "title": "LPIE \u2014 Loan Intelligence",
    "fullTitle": "Loan Performance Intelligence Engine (LPIE)",
    "tagline": "A smart credit-risk platform that spots bad loan data, predicts defaults early, and stress-tests portfolios.",
    "category": "ML & Data",
    "status": "FinTech AI",
    "accent": "#B45309",
    "visualType": "survival-ml",
    "shortDesc": "Credit risk control tower combining 14 integrity rules, calibrated multi-horizon ML, competing-risk survival, and stress testing.",
    "summary": "Banks and lenders manage thousands of loans at once \u2014 and a single spreadsheet error or missed warning sign can cost millions. Built for the Intain Campus FinTech Challenge 2026, LPIE checks loan data automatically for mistakes, predicts which loans are likely to fall behind, pay off early, or default over the next 3 to 12 months, runs economic stress tests, and gives human reviewers a plain-English AI assistant backed by real evidence.",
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
        "label": "Data Quality Checks",
        "value": "14 Rules",
        "note": "Automatically catches accounting mismatches, weird outliers, and sudden data shifts."
      },
      {
        "label": "Predictions Built",
        "value": "7 Outcomes",
        "note": "Forecasts late payments, defaults, early payoffs, and manual review flags."
      },
      {
        "label": "12-Month Default Score",
        "value": "96% AUC",
        "note": "Strong separation between risky and healthy loans on the 16k time-split test set."
      },
      {
        "label": "Automated Tests",
        "value": "58 Passing",
        "note": "Verified against data leaks, edge cases, and end-to-end pipeline checks."
      }
    ],
    "architectureMermaid": "graph LR\n  A[\"Raw CSV Pack & Servicer Updates\"] --> B[\"Schema Gate & Panel Feature Store (data.py)\"]\n  B --> C[\"14-Rule Profiler, MAD Outliers & PSI Drift (profiling.py)\"]\n  B --> D[\"Strict Time-Split & Leakage Gate\"]\n  D --> E[\"Calibrated HGB, RF & LightGBM Models (modeling.py)\"]\n  E --> F[\"Aalen-Johansen Survival & Markov Matrix (intelligence.py)\"]\n  E --> G[\"Isolation Forest & Rule Anomaly Queue\"]\n  E --> H[\"Monte Carlo Macro Stress Lab & TreeSHAP\"]\n  C --> G\n  G --> I[\"BM25 RAG & Policy-Gated Copilot (copilot.py)\"]\n  F --> J[\"Offline Control Tower & HTTP API (dashboard.py)\"]\n  H --> J\n  I --> J",
    "chartTitle": "PREDICTION ACCURACY ACROSS LOAN OUTCOMES (AUC)",
    "visualDataPoints": [
      {
        "label": "12-Month Default Prediction",
        "numeric": 0.96,
        "value": "0.960"
      },
      {
        "label": "12-Month Early Payoff",
        "numeric": 0.91,
        "value": "0.91+"
      },
      {
        "label": "Manual Review Needed",
        "numeric": 0.854,
        "value": "0.854"
      },
      {
        "label": "6-Month Late Payment",
        "numeric": 0.785,
        "value": "0.785"
      },
      {
        "label": "3-Month Late Payment",
        "numeric": 0.708,
        "value": "0.708"
      }
    ],
    "pillars": [
      {
        "title": "Clean Data First, Predictions Second",
        "subtitle": "Stops bad data from fooling the AI",
        "detail": "Before making a single forecast, LPIE runs 14 automatic checks looking for broken numbers, impossible balances, missing fields, and unexpected shifts over time. It also strictly separates past and future records so the model never cheats by peeking ahead at future answers.",
        "files": [
          "features.py",
          "data_quality.py"
        ]
      },
      {
        "title": "Trustworthy Risk Probabilities",
        "subtitle": "Calibrated percentages you can actually act on",
        "detail": "Instead of throwing out mysterious scores, LPIE predicts seven real-world loan outcomes and calibrates the percentages carefully \u2014 so when it says a loan has a 20% chance of trouble, roughly 20% of similar loans really do. It even audits itself rigorously on completely unseen borrowers.",
        "files": [
          "modeling.py",
          "calibration.py"
        ]
      },
      {
        "title": "What-If Economic Stress Testing",
        "subtitle": "See how loans survive tough markets",
        "detail": "Risk teams need to know what happens if interest rates rise or incomes drop. LPIE models both default and early payoff timelines together, flags unusual loan behavior automatically, and lets teams test how an entire portfolio would hold up under harsh economic scenarios.",
        "files": [
          "survival.py",
          "stress_test.py"
        ]
      },
      {
        "title": "Plain-English Explanations & AI Copilot",
        "subtitle": "Human reviewers stay in full control",
        "detail": "Every flagged loan comes with clear reasons explaining why it looks risky and what changes would lower that risk. A built-in AI assistant answers reviewer questions using only verified policy facts and numbers \u2014 never guessing or making up loan decisions.",
        "files": [
          "copilot.py",
          "dashboard.py"
        ]
      }
    ],
    "fileHighlights": [
      {
        "path": "scripts/make_demo_data.py",
        "purpose": "Creates realistic multi-month loan datasets for testing without private bank data."
      },
      {
        "path": "src/lpie/data_quality.py",
        "purpose": "Runs all 14 automatic health checks to catch bad rows and sudden data shifts."
      },
      {
        "path": "src/lpie/modeling.py",
        "purpose": "Trains the multi-horizon prediction models and verifies calibrated probabilities."
      },
      {
        "path": "src/lpie/survival.py",
        "purpose": "Estimates how loan defaults and early payoffs evolve month by month."
      },
      {
        "path": "src/lpie/copilot.py",
        "purpose": "Powers the evidence-grounded AI reviewer assistant with clear guardrails."
      }
    ],
    "apiHighlights": [
      "Generate realistic synthetic loan datasets to test the full pipeline safely",
      "Run 14 automated checks to catch data errors, outliers, and monthly drift",
      "Train and score calibrated risk models across 3, 6, and 12-month windows",
      "Simulate harsh economic scenarios and compare portfolio losses side-by-side",
      "Open a self-contained interactive HTML control tower right in your browser"
    ],
    "codeSnippet": {
      "caption": "Checking loan records rigorously so the system catches real anomalies and prevents future information from leaking into training.",
      "code": "    for t in range(1, horizon + 1):\n        n_at[t] = int((life.time >= t).sum())\n        d_def[t] = int(((life.time == t) & (life.event == \"default\")).sum())\n        d_pre[t] = int(((life.time == t) & (life.event == \"prepay\")).sum())\n        d_tot[t] = d_def[t] + d_pre[t]\n        c_at[t] = int(((life.time == t) & life.censored).sum())\n        s_before[t] = km_survival\n        if n_at[t] > 0:\n            km_survival *= (1 - d_tot[t] / n_at[t])\n            if n_at[t] > d_tot[t]:\n                km_var += d_tot[t] / (n_at[t] * (n_at[t] - d_tot[t]))  # Greenwood increment\n            cif_def[t] = cif_def[t - 1] + s_before[t] * d_def[t] / n_at[t]\n            cif_pre[t] = cif_pre[t - 1] + s_before[t] * d_pre[t] / n_at[t]",
      "filename": "src/lpi_engine/intelligence.py",
      "language": "python"
    },
    "relatedId": null,
    "extraDetails": "Built for the Intain Campus FinTech Challenge 2026 (AI Track). Designed to behave like a real institutional risk tool: transparent about limits, tested rigorously with 58 automated tests, and runnable completely offline."
  },
  {
    "id": "translateme",
    "index": 5,
    "repoName": "TranslateMe",
    "title": "TranslateMe (113M)",
    "fullTitle": "TranslateMe \u2014 Multilingual AI Translator Built From Scratch",
    "tagline": "A custom 113M-parameter translation AI connecting English, Hindi, Tamil, and Telugu \u2014 without pretrained models.",
    "category": "AI & LLMs",
    "status": "Trained \u00b7 Docker",
    "accent": "#4F46E5",
    "visualType": "nmt-transformer",
    "shortDesc": "Pure-PyTorch 113.29M Seq2Seq Transformer with RoPE, SwiGLU, and QK-Norm for 12-direction Indic\u2013English translation.",
    "summary": "Instead of calling Google Translate or fine-tuning an existing model, I built and trained a multilingual translation AI completely from scratch in PyTorch. It understands four very different scripts \u2014 English, Hindi, Tamil, and Telugu \u2014 and translates between all 12 language pairs in any direction. It comes with a clean web app for translating text or documents and an interactive lab view showing how the model works internally.",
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
        "label": "Model Size",
        "value": "113M",
        "note": "113.29 million parameters built from scratch \u2014 zero pretrained translation weights."
      },
      {
        "label": "Languages Supported",
        "value": "4 Languages",
        "note": "Translates all 12 directions between English, Hindi, Tamil, and Telugu."
      },
      {
        "label": "Top Translation Quality",
        "value": "34.2 BLEU",
        "note": "Strong Hindi-to-English score (65.2 chrF++) trained cleanly on two T4 GPUs."
      },
      {
        "label": "Shared Vocabulary",
        "value": "24,576 pieces",
        "note": "One custom word-piece dictionary shared smoothly across all four scripts."
      }
    ],
    "architectureMermaid": "graph LR\n    UI[\"React 18 + Vite SPA\"] -->|\"REST /api/*\"| API[\"FastAPI Router (routes.py)\"]\n    API -->|\"Translate & Attention\"| Engine[\"CustomMultilingualEngine\"]\n    API -->|\"TXT / PDF Parse\"| DocSvc[\"DocumentService (PyMuPDF)\"]\n    API -->|\"History & Stats\"| DB[(\"SQLite (SQLAlchemy)\")]\n    Engine -->|\"NFC + ByteLevel BPE\"| Tok[\"MultilingualSubwordTokenizer (24,576)\"]\n    Engine -->|\"KV-Cached Beam / Greedy\"| Model[\"ModernSeq2SeqTransformer (113.29M)\"]\n    Model -->|\"8 Layers\"| Enc[\"Pre-LN Encoder (RoPE + QK-Norm + SwiGLU)\"]\n    Model -->|\"4 Layers\"| Dec[\"Pre-LN Decoder (Cross-Attn + Soft-Cap 30.0)\"]",
    "chartTitle": "TRANSLATION QUALITY BY DIRECTION (HIGHER IS BETTER)",
    "visualDataPoints": [
      {
        "label": "Hindi \u2192 English",
        "numeric": 65.19,
        "value": "65.2 chrF++"
      },
      {
        "label": "Tamil \u2192 English",
        "numeric": 58.29,
        "value": "58.3 chrF++"
      },
      {
        "label": "Telugu \u2192 English",
        "numeric": 49.61,
        "value": "49.6 chrF++"
      },
      {
        "label": "English \u2192 Hindi",
        "numeric": 47.08,
        "value": "47.1 chrF++"
      },
      {
        "label": "Hindi \u2192 Tamil",
        "numeric": 45.02,
        "value": "45.0 chrF++"
      },
      {
        "label": "Telugu \u2192 Tamil",
        "numeric": 40.86,
        "value": "40.9 chrF++"
      }
    ],
    "pillars": [
      {
        "title": "Modern Translation Brain From Zero",
        "subtitle": "Deep reader + fast writer architecture",
        "detail": "Translating a sentence takes two skills: deeply understanding the source language, then writing natural phrasing in the target language. I used 8 layers to read carefully and 4 fast layers to generate the translation \u2014 balancing high accuracy with quick response times.",
        "files": [
          "ml_lab/custom_transformer/"
        ]
      },
      {
        "title": "Handles Four Very Different Scripts",
        "subtitle": "One model for English, Hindi, Tamil & Telugu",
        "detail": "Instead of building 12 separate mini-translators, one shared model learns the meaning behind all four languages together. A custom tokenizer splits words smoothly across Latin, Devanagari, Tamil, and Telugu scripts so rare words and endings still translate gracefully.",
        "files": [
          "backend/app/services/language_detector.py",
          "docs/DATASETS.md"
        ]
      },
      {
        "title": "Fast Text & Document Translation",
        "subtitle": "Built for real everyday use",
        "detail": "During translation, the model caches what it has already written so it doesn't redo work on every word. Users can paste quick sentences, auto-detect the source language, translate full documents, and browse their past history.",
        "files": [
          "backend/app/services/custom_multilingual_service.py",
          "backend/app/services/document_service.py"
        ]
      },
      {
        "title": "Interactive Learning & Docker Setup",
        "subtitle": "Easy to run, inspect, and reproduce",
        "detail": "The web frontend pairs a clean translator with interactive deep-learning visuals explaining attention and training curves. Everything is packaged in Docker so anyone can launch the full backend and UI reliably.",
        "files": [
          "frontend/",
          "docker-compose.yml"
        ]
      }
    ],
    "fileHighlights": [
      {
        "path": "ml_lab/custom_transformer/rope.py",
        "purpose": "Teaches the model how word positions relate across different language grammars."
      },
      {
        "path": "backend/app/services/custom_multilingual_service.py",
        "purpose": "Loads the trained 113M model and runs fast cached translation."
      },
      {
        "path": "backend/app/services/document_service.py",
        "purpose": "Extracts and translates longer uploaded documents cleanly."
      },
      {
        "path": "backend/app/api/routes.py",
        "purpose": "Connects the web app to translation, detection, and history endpoints."
      },
      {
        "path": "frontend/",
        "purpose": "Clean React interface for translating text and exploring how the AI works."
      }
    ],
    "apiHighlights": [
      "Translate text instantly between English, Hindi, Tamil, and Telugu in any direction",
      "Automatically detect which language a user pasted before translating",
      "Upload and translate full documents while keeping formatting readable",
      "View saved translation history stored neatly in the database",
      "Run the entire trained translator locally or inside Docker in one command"
    ],
    "codeSnippet": {
      "caption": "Rotary position math inside TranslateMe \u2014 helping the model track exact word order across different sentence structures.",
      "code": "    # Split x into pairs of dimensions\n    x1 = x[..., 0::2]  # even indices\n    x2 = x[..., 1::2]  # odd indices\n\n    # Apply 2D rotation:\n    # [x1_rot] = [cos, -sin] [x1]\n    # [x2_rot]   [sin,  cos] [x2]\n    out1 = x1 * c - x2 * s\n    out2 = x1 * s + x2 * c\n\n    # Interleave back\n    out = torch.stack([out1, out2], dim=-1).flatten(-2)\n    return out",
      "filename": "ml_lab/custom_transformer/rope.py",
      "language": "python"
    },
    "relatedId": null,
    "extraDetails": "Trained across 137,500 steps on dual Tesla T4 GPUs, reaching a best validation loss of 1.06 with a single 432 MB checkpoint. Built without calling external translation APIs."
  },
  {
    "id": "voice-ai-orchestrator",
    "index": 6,
    "repoName": "voice-ai-orchestrator",
    "title": "Voice AI Orchestrator",
    "fullTitle": "Voice AI Orchestrator \u2014 Automated Phone Call & Lead Scoring Platform",
    "tagline": "A platform that makes real AI phone calls, listens to every conversation, and scores leads automatically.",
    "category": "AI & LLMs",
    "status": "Production",
    "accent": "#9333EA",
    "visualType": "voice-dag",
    "shortDesc": "Multi-tenant voice AI SaaS combining Vapi PSTN calls, WebRTC audio, WebSocket telemetry, and a 5-node LangGraph evaluator.",
    "summary": "Sales and support teams spend hours dialing leads and taking messy call notes. Voice AI Orchestrator automates that entire workflow: it places real outbound phone calls (or lets you test calls right in your browser), passes the live transcript through a smart 5-step AI reviewer, double-checks how confident the AI is before trusting the verdict, and updates the live dashboard instantly the moment a call finishes.",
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
        "label": "Review Steps",
        "value": "5-Step AI",
        "note": "Breaks down each call, reads tone, scores the lead, checks confidence, and saves results."
      },
      {
        "label": "Human Safety Net",
        "value": "< 60% Flag",
        "note": "Whenever the AI is unsure, it flags the call for a human teammate instead of guessing."
      },
      {
        "label": "Simultaneous Calls",
        "value": "5 at Once",
        "note": "Safely runs multiple outbound calls in parallel without overloading the server."
      },
      {
        "label": "Live Updates",
        "value": "Instant Sync",
        "note": "Results appear on the dashboard immediately via real-time WebSocket updates."
      }
    ],
    "architectureMermaid": "graph TD\n    UI[\"React 19 Studio (Vercel SPA)\"] -->|\"REST + JWT Bearer\"| API[\"FastAPI Router (Render Container)\"]\n    UI <-->|\"WebRTC Audio (@vapi-ai/web)\"| VAPI[\"Vapi Telephony Engine\"]\n    UI <-->|\"WS /api/ws/leads\"| WSHUB[\"ConnectionManager WebSocket Hub\"]\n    API -->|\"Semaphore(5) Outbound Dial\"| VAPI\n    VAPI -->|\"POST /api/webhooks/vapi\"| API\n    API -->|\"BackgroundTasks\"| LG[\"5-Node LangGraph DAG (agent.py)\"]\n    LG -->|\"Node 1-3: Segment, Sentiment, Score\"| LLM[\"OpenAI / Groq / Calibrated Heuristic\"]\n    LG -->|\"Node 4: Confidence < 0.60 or Conflict\"| HITL[\"Human-in-the-Loop Gate (NEEDS_REVIEW)\"]\n    LG -->|\"Node 5: Atomic Persist & Broadcast\"| DB[\"MongoDB Atlas / Mongomock Fallback\"]\n    DB -->|\"Emit lead_updated\"| WSHUB",
    "chartTitle": "HOW THE AI MEASURES CONFIDENCE IN A CALL",
    "visualDataPoints": [
      {
        "label": "How Clear the Caller's Intent Was",
        "numeric": 40,
        "value": "40%"
      },
      {
        "label": "Depth of Engagement",
        "numeric": 22,
        "value": "22%"
      },
      {
        "label": "Fit Against Qualification Checklist",
        "numeric": 20,
        "value": "20%"
      },
      {
        "label": "Tone & Sentiment Consistency",
        "numeric": 18,
        "value": "18%"
      }
    ],
    "pillars": [
      {
        "title": "Real Phone Calls + Browser Testing",
        "subtitle": "Try agents safely before dialing customers",
        "detail": "Teams can launch real outbound phone campaigns through Vapi telephony or test their voice AI agent directly inside the browser microphone \u2014 making it easy to tune scripts and behavior before ever calling a customer.",
        "files": [
          "backend/vapi.py",
          "frontend/src/components/AgentsConfig.jsx"
        ]
      },
      {
        "title": "Smart 5-Step Call Analysis",
        "subtitle": "More reliable than a single AI prompt",
        "detail": "Rather than asking one giant prompt to grade an entire call, the backend walks each transcript through five focused steps: cleaning up turns, reading mood and tone, scoring against the business rubric, checking confidence, and updating the lead's final status.",
        "files": [
          "backend/agent.py"
        ]
      },
      {
        "title": "Built-In Safety & Backup Models",
        "subtitle": "Never blindly trusts an uncertain answer",
        "detail": "If a transcript is short, noisy, or ambiguous, the confidence score drops below 60% and the call is routed to a human reviewer. A 4-tier backup chain also switches AI providers automatically if one service hits a limit or goes down.",
        "files": [
          "backend/agent.py",
          "backend/main.py"
        ]
      },
      {
        "title": "Live Command Dashboard",
        "subtitle": "Watch leads update in real time",
        "detail": "Multiple organizations can sign in safely with isolated workspaces. As soon as a phone call ends, the dashboard streams the transcript, visual pipeline trace, mood summary, and final score straight onto the screen \u2014 no refresh needed.",
        "files": [
          "frontend/src/components/Dashboard.jsx",
          "frontend/src/components/PipelineVisualizer.jsx"
        ]
      }
    ],
    "fileHighlights": [
      {
        "path": "backend/agent.py",
        "purpose": "Runs the 5-step LangGraph workflow that reads, scores, and double-checks every call."
      },
      {
        "path": "backend/vapi.py",
        "purpose": "Connects to Vapi telephony to place calls and receive transcripts."
      },
      {
        "path": "backend/main.py",
        "purpose": "Main FastAPI server with authentication, webhooks, and live dashboard updates."
      },
      {
        "path": "frontend/src/components/PipelineVisualizer.jsx",
        "purpose": "Shows each step of how the AI evaluated a conversation visually."
      },
      {
        "path": "frontend/src/components/CallLogs.jsx",
        "purpose": "Browse full transcripts, mood readouts, confidence scores, and flagged calls."
      }
    ],
    "apiHighlights": [
      "Trigger outbound AI phone campaigns with safe concurrency limits",
      "Test voice agents interactively right inside your web browser",
      "Receive end-of-call transcripts automatically and evaluate them in the background",
      "Stream live lead scores and call status straight to the React dashboard",
      "Customize agent scripts and scoring rubrics separately for each workspace"
    ],
    "codeSnippet": {
      "caption": "Part of the 5-step call reviewer that scores transcripts and flags uncertain decisions for human review.",
      "code": "def route_after_evaluation(state: AgentState) -> Literal[\"confidence_check\", \"state_update\"]:\n    \"\"\"Route low-confidence, unanswered, or sentiment-contradictory calls to HITL gate.\"\"\"\n    confidence = float(state.get(\"confidence_score\", 0.0))\n    status = state.get(\"status_outcome\", LeadStatus.NEEDS_REVIEW)\n    status_val = status.value if hasattr(status, \"value\") else str(status)\n    sentiment = state.get(\"sentiment\", \"NEUTRAL\")\n    sentiment_score = float(state.get(\"sentiment_score\", 0.0))\n    quality_flag = (state.get(\"dialogue_metrics\") or {}).get(\"call_quality_flag\", \"ENGAGED\")\n\n    if confidence < 0.60:\n        return \"confidence_check\"\n    if quality_flag in (\"VOICEMAIL_OR_IVR\", \"NO_PROSPECT_RESPONSE\"):\n        return \"confidence_check\"\n    if status_val == LeadStatus.QUALIFIED.value and sentiment == \"NEGATIVE\" and sentiment_score <= -0.35:\n        return \"confidence_check\"\n    return \"state_update\"",
      "filename": "backend/agent.py",
      "language": "python"
    },
    "relatedId": null,
    "extraDetails": "Includes 26 REST endpoints plus a live WebSocket stream, wrapped in Docker with an automatic keep-alive workflow so the hosted demo stays responsive."
  },
  {
    "id": "atc-simulator",
    "index": 7,
    "repoName": "ATC-Simulator-",
    "title": "ATC Simulator",
    "fullTitle": "ATC Simulator \u2014 Air Traffic Control Command Center",
    "tagline": "A live air traffic radar simulator with real-time plane movement, collision warnings, and voice radio.",
    "category": "Real-Time & Systems",
    "status": "Production",
    "accent": "#0369A1",
    "visualType": "radar-scope",
    "shortDesc": "Real-time Air Traffic Control simulator with a 20 Hz Node.js physics loop, 60 FPS Canvas radar, TCAS wake separation, and voice radio.",
    "summary": "Built to feel like a real airport control tower inside the browser. The server calculates every aircraft's exact speed, altitude, fuel, weather drift, and runway queues 20 times every second, while the radar screen smoothly draws everything at 60 frames per second. Controllers can issue headings and landing clearances by click or voice, monitor safety alerts, and even download live flight reports.",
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
        "label": "Server Updates",
        "value": "20 / sec",
        "note": "The backend moves every aircraft smoothly and consistently regardless of browser lag."
      },
      {
        "label": "Radar Smoothness",
        "value": "60 FPS",
        "note": "Fluid Canvas radar animation separated from slower text updates to keep CPU usage tiny."
      },
      {
        "label": "Airport Capacity",
        "value": "15 Planes",
        "note": "Simultaneous flights across two runways (09L/27R) and six airport gates (A1\u2013A6)."
      },
      {
        "label": "Safety Alerts",
        "value": "TCAS Rings",
        "note": "Warns early when planes get too close \u2014 stricter spacing behind heavy jets."
      }
    ],
    "architectureMermaid": "graph TD\n    ClientUI[\"React 19 UI (2 FPS Throttled)\"]\n    Radar[\"HiDPI Canvas Radar (60 FPS + Offscreen Cache)\"]\n    Voice[\"Web Audio + 16 kHz Int16 PCM Voice Radio\"]\n    SockClient[\"Socket.io Client (WS + Polling Fallback)\"]\n    ServerAPI[\"Express 5 REST API (/login, /health, /export, /export/pdf)\"]\n    SockServer[\"Socket.io Server (Role Auth + 25 cmd/s Rate Limit)\"]\n    GameLoop[\"GameServer (20 Hz Clamped-dt Loop)\"]\n    SimSub[\"Aircraft, Runway Mutex, TCAS & WeatherSystem\"]\n    MongoDB[(\"MongoDB Atlas (5s Batched Writes + 24h TTL)\")]\n\n    ClientUI <--> SockClient\n    Radar <--> SockClient\n    Voice <--> SockClient\n    ServerAPI --> ClientUI\n    SockClient <-->|\"20 Hz Volatile State + Incremental Logs + PCM\"| SockServer\n    SockServer <--> GameLoop\n    GameLoop --> SimSub\n    GameLoop -.->|\"insertMany (5s)\"| MongoDB",
    "chartTitle": "REAL-TIME SIMULATOR NUMBERS",
    "visualDataPoints": [
      {
        "label": "Radar Screen Target Speed",
        "numeric": 60,
        "value": "60 FPS"
      },
      {
        "label": "Max Player Commands / Sec",
        "numeric": 25,
        "value": "25 cmds"
      },
      {
        "label": "Backend Physics Tick Rate",
        "numeric": 20,
        "value": "20 Hz"
      },
      {
        "label": "Max Concurrent Aircraft",
        "numeric": 15,
        "value": "15 planes"
      },
      {
        "label": "Early Warning Radius",
        "numeric": 12,
        "value": "12 units"
      }
    ],
    "pillars": [
      {
        "title": "Smooth Radar Without Freezing the Browser",
        "subtitle": "Separates heavy animation from text UI",
        "detail": "Updating a React webpage 20 times a second makes browsers sluggish. To fix that, the radar canvas draws directly at a silky 60 frames per second by predicting motion between server updates, while side-panel text refreshes calmly twice a second.",
        "files": [
          "client/src/components/RadarView.jsx",
          "server/game/GameServer.js"
        ]
      },
      {
        "title": "Automatic Collision & Wake Warnings",
        "subtitle": "Watches every pair of planes in 3D",
        "detail": "On every server tick, the simulator checks both horizontal distance and altitude gap between aircraft. If two planes come too close \u2014 especially behind a heavy jet leaving wake turbulence \u2014 the radar immediately triggers caution or urgent conflict alerts.",
        "files": [
          "server/game/ConflictDetector.js",
          "server/game/Weather.js"
        ]
      },
      {
        "title": "Voice Radio & Realistic Audio",
        "subtitle": "Talk to planes like a real controller",
        "detail": "Using built-in browser speech and audio APIs, controllers can listen to crisp radio alerts and issue spoken instructions \u2014 turning a standard dashboard into an immersive command-center experience.",
        "files": [
          "client/src/services/voice.js",
          "client/src/services/sound.js"
        ]
      },
      {
        "title": "Flight Logs & Instant Report Exports",
        "subtitle": "No temporary files cluttering the server",
        "detail": "Snapshots of the airspace are recorded to MongoDB like a black box. When you export a PDF or CSV flight report, the server streams it straight from memory to your download bar so disk space is never wasted.",
        "files": [
          "server/reports.js",
          "server/db.js"
        ]
      }
    ],
    "fileHighlights": [
      {
        "path": "server/game/GameServer.js",
        "purpose": "Runs the main 20-times-per-second airspace clock and broadcasts live state."
      },
      {
        "path": "server/game/Aircraft.js",
        "purpose": "Calculates each plane's turning, climbing, fuel burn, and movement."
      },
      {
        "path": "server/game/ConflictDetector.js",
        "purpose": "Spots unsafe proximity between planes and triggers TCAS warnings."
      },
      {
        "path": "client/src/components/RadarView.jsx",
        "purpose": "Draws the crisp 60 FPS interactive radar scope and flight tags."
      },
      {
        "path": "server/reports.js",
        "purpose": "Creates downloadable PDF/CSV activity logs directly in memory."
      }
    ],
    "apiHighlights": [
      "Sign in quickly with a controller session token to manage live airspace",
      "Send heading, speed, altitude, landing, and gate commands over WebSockets",
      "Switch between live tower controls and a passenger-friendly flight board view",
      "Export clean PDF and CSV airspace logs streamed straight from server memory",
      "Automated tests covering runways, weather effects, and conflict alerts"
    ],
    "codeSnippet": {
      "caption": "Aircraft physics logic updating position smoothly along its assigned heading and speed on every simulation tick.",
      "code": "    static vectorToHeading(dx, dy) {\n        return Aircraft.normalizeHeading(Math.atan2(dy, dx) * (180 / Math.PI) + 90);\n    }\n\n    static headingToRadians(h) {\n        return (h - 90) * (Math.PI / 180);\n    }\n\n    static turnToward(current, target, turnRate, dt) {\n        let diff = target - current;\n        while (diff > 180) diff -= 360;\n        while (diff < -180) diff += 360;\n\n        if (Math.abs(diff) <= Math.max(2, turnRate * dt)) {\n            return Aircraft.normalizeHeading(target);\n        }\n        return Aircraft.normalizeHeading(current + Math.sign(diff) * turnRate * dt);\n    }",
      "filename": "server/game/Aircraft.js",
      "language": "javascript"
    },
    "relatedId": null,
    "extraDetails": "Live on Vercel with a real-time Socket.io backend, supporting desktop tower operators and a simplified passenger view."
  },
  {
    "id": "talktome",
    "index": 8,
    "repoName": "talk-to-me",
    "title": "TalkToMe",
    "fullTitle": "TalkToMe \u2014 Real-Time Chat & Group Video Calling",
    "tagline": "A messaging and group calling app built for both web browsers and mobile phones.",
    "category": "Real-Time & Systems",
    "status": "Production",
    "accent": "#059669",
    "visualType": "webrtc-mesh",
    "shortDesc": "Full-stack messaging and WebRTC mesh group calling platform built across React/Vite, Expo 57, Socket.io, and Metered TURN.",
    "summary": "TalkToMe brings instant messaging and peer-to-peer video/audio calling together in one project \u2014 with both a React web app and an Expo React Native mobile app sharing the same backend. It supports one-on-one and group chats, live typing indicators, read receipts, image sharing, and direct group video calls that connect even on tricky Wi-Fi or office networks.",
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
        "label": "Apps Built",
        "value": "Web + Mobile",
        "note": "One backend powering both the React web app and the React Native mobile app."
      },
      {
        "label": "Calling Style",
        "value": "Direct P2P",
        "note": "Audio and video flow directly between callers using WebRTC mesh rooms."
      },
      {
        "label": "Read Receipts",
        "value": "3 Clear States",
        "note": "Shows Sent (1 tick), Delivered (2 gray ticks), and Read (2 blue ticks)."
      },
      {
        "label": "Firewall Friendly",
        "value": "Port 443 / 80",
        "note": "Uses secure TURN relay fallback so calls connect even behind strict networks."
      }
    ],
    "architectureMermaid": "graph LR\n    UI[\"React + Vite UI\"] -->|\"HTTPS CRUD\"| API[\"Express REST API\"]\n    UI <-->|\"WSS Signaling & Presence\"| SOCK[\"Socket.io Server\"]\n    RTC[\"WebRTC Mesh Engine\"] <-->|\"State & Streams\"| UI\n    API <-->|\"JWT Verification\"| AUTH[\"JWT Auth\"]\n    SOCK <-->|\"JWT Verification\"| AUTH\n    API -->|\"Mongoose ODM\"| DB[\"MongoDB Atlas\"]\n    UI -->|\"Media Upload\"| CDN[\"Cloudinary\"]\n    RTC -.->|\"ICE & Port 443 Relay\"| TURN[\"Metered TURN / STUN\"]\n    RTC <-->|\"P2P Media Streams\"| PEER[\"Peer Browser\"]\n    TURN -.->|\"Fallback Relay\"| PEER",
    "chartTitle": "WHAT POWERS TALKTOME",
    "visualDataPoints": [
      {
        "label": "Group Call Coordination Steps",
        "numeric": 5,
        "value": "5 events"
      },
      {
        "label": "1-on-1 Call Signal Steps",
        "numeric": 3,
        "value": "3 events"
      },
      {
        "label": "Core Backend Route Groups",
        "numeric": 3,
        "value": "Users / Chats / Msgs"
      },
      {
        "label": "Message Delivery Tick States",
        "numeric": 3,
        "value": "Sent / Deliv / Read"
      },
      {
        "label": "Client Platforms",
        "numeric": 2,
        "value": "Web + Mobile"
      }
    ],
    "pillars": [
      {
        "title": "Direct Group Video & Audio Calls",
        "subtitle": "Low-latency calls without heavy video servers",
        "detail": "When a group call starts, the server introduces everyone in the room and steps out of the way so video and audio travel directly between participants. That keeps calls snappy and cuts down server bandwidth.",
        "files": [
          "TalkToMe-web/backend/server.js",
          "GroupCallProvider.jsx"
        ]
      },
      {
        "title": "Works Across Tricky Networks",
        "subtitle": "Smart backup relays for tough firewalls",
        "detail": "Direct calls often fail on campus Wi-Fi, mobile hotspots, or corporate firewalls. TalkToMe adds Metered STUN/TURN fallback servers over standard web ports (443 and 80) so calls still go through reliably.",
        "files": [
          "CallProvider.jsx",
          "GroupCallProvider.jsx"
        ]
      },
      {
        "title": "Instant Chat, Presence & Ticks",
        "subtitle": "Feels lively and responsive",
        "detail": "Online/offline status tracks multiple open tabs properly, typing indicators appear instantly, and every message updates live across devices as it moves from sent to delivered to read.",
        "files": [
          "TalkToMe-web/backend/server.js",
          "ChatBox.jsx"
        ]
      },
      {
        "title": "One Monorepo for Web & Android",
        "subtitle": "Built once, shipped everywhere",
        "detail": "The repository cleanly separates the React/Vite web frontend, the Node/Express/MongoDB backend, and the Expo 57 React Native mobile app \u2014 complete with an automated GitHub workflow to build the Android APK.",
        "files": [
          "TalkToMe-web/",
          "TalkToMe-app/",
          ".github/workflows/build-apk.yml"
        ]
      }
    ],
    "fileHighlights": [
      {
        "path": "TalkToMe-web/backend/server.js",
        "purpose": "Coordinates live chat messages, online presence, and WebRTC call signaling."
      },
      {
        "path": "TalkToMe-web/frontend/src/Context/GroupCallProvider.jsx",
        "purpose": "Manages peer-to-peer group call connections in the browser."
      },
      {
        "path": "TalkToMe-web/frontend/src/components/ChatBox.jsx",
        "purpose": "Renders the live message stream, typing cues, and read receipts."
      },
      {
        "path": "TalkToMe-app/context/CallProvider.jsx",
        "purpose": "Handles mobile video and audio calls using React Native WebRTC."
      },
      {
        "path": ".github/workflows/build-apk.yml",
        "purpose": "Automatically builds the Android APK right from GitHub."
      }
    ],
    "apiHighlights": [
      "Sign up, log in securely, search users, and update profile pictures",
      "Create one-on-one or group chats and manage group members",
      "Send instant messages with live typing status and read-receipt ticks",
      "Start, join, leave, or end both 1-on-1 and group video/audio calls"
    ],
    "codeSnippet": {
      "filename": "TalkToMe-web/backend/server.js",
      "language": "javascript",
      "caption": "How the server introduces a new caller to everyone already inside a group call and forwards connection signals cleanly.",
      "code": "socket.on('gc-join', ({ chatId, userInfo }) => {\n  if (!groupCallRooms.has(chatId)) groupCallRooms.set(chatId, new Map());\n  const room = groupCallRooms.get(chatId);\n\n  const existing = Array.from(room.values()).filter((p) => p.userId !== userInfo.userId);\n  socket.emit('gc-peers', { peers: existing });\n\n  room.set(userInfo.userId, { socketId: socket.id, ...userInfo });\n  existing.forEach((participant) => {\n    socket.in(participant.userId).emit('gc-user-joined', {\n      userInfo: { ...userInfo, socketId: socket.id }\n    });\n  });\n});\n\nsocket.on('gc-signal', ({ to, from, signal, chatId }) => {\n  const room = groupCallRooms.get(chatId);\n  if (room && room.has(to)) {\n    io.to(room.get(to).socketId).emit('gc-signal', { from, signal });\n  }\n});"
    },
    "relatedId": null,
    "extraDetails": "Both the web frontend (Vercel) and real-time backend (Render) are deployed and live, alongside the companion React Native app."
  },
  {
    "id": "sea-animal-classifier",
    "index": 9,
    "repoName": "Sea-Animal-Classifier",
    "title": "Bio-HMSC: Sea Animal AI",
    "fullTitle": "Bio-HMSC \u2014 Sea Animal Classifier & Research Guide",
    "tagline": "Upload a marine photo to identify 23 ocean species with 94% accuracy \u2014 plus an instant species summary.",
    "category": "ML & Data",
    "status": "Live \u00b7 Research",
    "accent": "#0284C7",
    "visualType": "vision-net",
    "shortDesc": "Dual-head EfficientNetV2-M classifier (94.16% top-1 accuracy, 23 species) paired with FastAPI, React 19, and a Wikipedia agent.",
    "summary": "Bio-HMSC is a computer-vision web app that recognizes 23 different marine animals \u2014 from dolphins and jellyfish to sea turtles and sharks \u2014 from a single photo. Instead of just printing a name and stopping there, it also tells you which broader animal family the creature belongs to, shows how confident it is, and fetches an easy-to-read fact sheet from Wikipedia automatically.",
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
        "label": "Test Accuracy",
        "value": "94.16%",
        "note": "Correctly identified the exact species on 94%+ of 2,038 unseen test photos."
      },
      {
        "label": "Species Covered",
        "value": "23 Species",
        "note": "Organized into 5 broader marine animal groups for smarter, safer guesses."
      },
      {
        "label": "Model Size",
        "value": "53.5M",
        "note": "Built on EfficientNetV2-M \u2014 accurate yet light enough to serve smoothly."
      },
      {
        "label": "Broader Group Accuracy",
        "value": "96.81%",
        "note": "Almost always gets the right biological family even on lookalike species."
      }
    ],
    "architectureMermaid": "graph LR\n    UI[\"React 19 + Vite SPA (Vercel)\"] -->|\"POST /predict\"| API[\"FastAPI Server (HF Spaces Docker)\"]\n    UI -->|\"POST /agent/research\"| API\n    API --> Prep[\"Image Resize (384x384) + Flip TTA\"]\n    Prep --> Backbone[\"EfficientNetV2-M Backbone (~53.5M Params)\"]\n    Backbone --> MLP[\"Shared MLP (512-dim BatchNorm + SiLU)\"]\n    MLP --> Fine[\"Species Head (23 Classes, T=0.7)\"]\n    MLP --> Coarse[\"Coarse Taxa Head (5 Phyla)\"]\n    API --> Agent[\"Research Agent (Semantic Map + 3-Tier Fallback)\"]\n    Agent --> Wiki[\"Wikipedia Action API\"]\n    Cron[\"GitHub Actions Cron (30m) + keep_alive.py\"] -->|\"GET /\"| API",
    "chartTitle": "HOW EACH IMPROVEMENT BOOSTED ACCURACY",
    "visualDataPoints": [
      {
        "label": "Starting Baseline Model",
        "numeric": 87.41,
        "value": "87.4%"
      },
      {
        "label": "+ Animal-Family Training Loss",
        "numeric": 89.25,
        "value": "89.3%"
      },
      {
        "label": "+ Smoothed Model Weights (EMA)",
        "numeric": 91.5,
        "value": "91.5%"
      },
      {
        "label": "+ Multi-View Test Checking (Final)",
        "numeric": 94.16,
        "value": "94.2%"
      },
      {
        "label": "Broader Group Accuracy",
        "numeric": 96.81,
        "value": "96.8%"
      }
    ],
    "pillars": [
      {
        "title": "Smarter Mistakes Using Biology",
        "subtitle": "Predicts both exact species and family group",
        "detail": "Confusing two similar fish is much less serious than confusing a whale with a crab. By training two prediction heads together and penalizing bigger biological mistakes more heavily, the model jumped in both accuracy and reliability.",
        "files": [
          "backend/ml_model.py"
        ]
      },
      {
        "title": "Steady Accuracy Upgrades (+6.75%)",
        "subtitle": "Step-by-step improvements verified on test data",
        "detail": "Starting from an 87.4% baseline, each carefully tested idea pushed accuracy higher \u2014 family-aware training, smoothed weight averaging, and checking both the normal and horizontally flipped image at prediction time brought the final score to 94.16%.",
        "files": [
          "backend/ml_model.py"
        ]
      },
      {
        "title": "Instant Wikipedia Fact Sheets",
        "subtitle": "Turns a label into something worth reading",
        "detail": "Once a species is identified, a built-in research helper automatically pulls a clean, readable overview from Wikipedia so curious users, students, or divers can immediately learn about the animal's habitat and biology.",
        "files": [
          "backend/app.py"
        ]
      },
      {
        "title": "Clean Split Hosting",
        "subtitle": "Fast frontend + dedicated AI server",
        "detail": "The React web app runs on Vercel for instant page loads, while the PyTorch model lives inside a Docker container on Hugging Face Spaces \u2014 keeping the two sides independent and easy to update.",
        "files": [
          "Dockerfile",
          "frontend/"
        ]
      }
    ],
    "fileHighlights": [
      {
        "path": "backend/ml_model.py",
        "purpose": "Defines the dual-head EfficientNetV2-M image classifier and flip-check prediction."
      },
      {
        "path": "backend/app.py",
        "purpose": "FastAPI service handling image uploads, predictions, and Wikipedia summaries."
      },
      {
        "path": "Dockerfile",
        "purpose": "Packages the Python AI backend cleanly for Hugging Face Spaces."
      },
      {
        "path": "frontend/",
        "purpose": "Clean React 19 interface for dragging in photos and reading results."
      }
    ],
    "apiHighlights": [
      "Upload any marine animal photo to get top predictions and confidence bars",
      "See both the exact species name and its broader marine family group",
      "Automatically fetch a plain-English species summary from Wikipedia",
      "Health-check endpoints keep the hosted AI container awake and responsive"
    ],
    "codeSnippet": {
      "caption": "The dual-head PyTorch model that predicts both the exact species and its broader biological family at the same time.",
      "code": "def predict_image(img: Image.Image):\n    m = get_model()\n    m.eval() # Force eval mode right before prediction\n    x = transform(img).unsqueeze(0).to(device)\n    \n    # Test-Time Augmentation (TTA) - Horizontal Flip\n    x_flipped = torch.flip(x, dims=[3])\n    \n    with torch.no_grad():\n        s_out_orig, _ = m(x)\n        s_out_flipped, _ = m(x_flipped)\n        outputs = (s_out_orig + s_out_flipped) / 2.0\n        \n        temperature = 0.7\n        probs = torch.softmax(outputs / temperature, dim=1)\n        \n    top3_probs, top3_indices = torch.topk(probs, 3, dim=1)",
      "filename": "backend/ml_model.py",
      "language": "python"
    },
    "relatedId": null,
    "extraDetails": "Live on Vercel with its PyTorch API hosted on Hugging Face Spaces. Evaluated on 2,038 unseen test images with a 0.99 ROC-AUC score."
  },
  {
    "id": "smartagro",
    "index": 10,
    "repoName": "SmartAgro",
    "title": "SmartAgro (AgroSight)",
    "fullTitle": "SmartAgro (AgroSight) \u2014 Satellite Crop Health Screening",
    "tagline": "Draw a farm on a satellite map to spot stressed crops automatically using real Sentinel-2 imagery.",
    "category": "ML & Data",
    "status": "Production",
    "accent": "#15803D",
    "visualType": "spectral-map",
    "shortDesc": "Precision-agriculture platform analyzing Sentinel-2 imagery with polygon raster masking, NDVI/SAVI/NDWI maps, and K-Means clustering.",
    "summary": "Walking across hundreds of acres to find dry or unhealthy patches takes days. SmartAgro lets farmers or researchers simply draw a field outline on an interactive satellite map (or upload their own satellite files). It pulls clear Sentinel-2 images, masks out everything outside the field, maps plant health and moisture, and groups zones into healthy, moderate, and stressed areas using machine learning.",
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
        "label": "Max Field Size",
        "value": "25,000 ha",
        "note": "Supports anything from a small farm plot up to huge regional zones safely."
      },
      {
        "label": "Map Resolution",
        "value": "20m / pixel",
        "note": "Balances sharp satellite detail with fast, responsive analysis grids."
      },
      {
        "label": "Zone Grouping",
        "value": "3 Crop Zones",
        "note": "Automatically separates Healthy, Moderate, and Stressed areas using K-Means."
      },
      {
        "label": "Cloud Filter",
        "value": "< 35% Cloud",
        "note": "Searches the last 120 days to pick the clearest available satellite pass."
      }
    ],
    "architectureMermaid": "graph LR\n    UI[\"React 19 + Vite UI\"] -->|\"Draw Polygon or Upload TIF\"| MAP[\"Leaflet Geoman + Turf.js\"]\n    MAP -->|\"POST /api/analyze-async\"| API[\"FastAPI Async Server\"]\n    UI -->|\"POST /api/analyze-local\"| API\n    API -->|\"Background Task\"| STAC[\"Microsoft Planetary Computer STAC\"]\n    STAC -->|\"Sentinel-2 B02 B03 B04 B08 SCL\"| RASTER[\"Rasterio Polygon Mask & Indices\"]\n    API -->|\"Lat/Lon Queries\"| CTX[\"Open-Meteo & Nominatim APIs\"]\n    RASTER -->|\"Masked NDVI Matrix\"| KMEANS[\"Scikit-Learn 1D K-Means\"]\n    KMEANS -->|\"Dynamic Vigour Classes & Stats\"| MAPS[\"Matplotlib Base64 Raster Maps\"]\n    MAPS -->|\"Poll /api/status/{job_id}\"| DASH[\"Recharts Screening Dashboard\"]",
    "chartTitle": "SATELLITE SCREENING SETTINGS",
    "visualDataPoints": [
      {
        "label": "Max Grid Detail (pixels)",
        "numeric": 384,
        "value": "384 px"
      },
      {
        "label": "Satellite Search History",
        "numeric": 120,
        "value": "120 days"
      },
      {
        "label": "Minimum Grid Size",
        "numeric": 96,
        "value": "96 px"
      },
      {
        "label": "Cloud Cover Cutoff",
        "numeric": 35,
        "value": "< 35%"
      },
      {
        "label": "Ground Pixel Size",
        "numeric": 20,
        "value": "20 m"
      }
    ],
    "pillars": [
      {
        "title": "Draw Your Exact Field Shape",
        "subtitle": "Only analyzes the land you actually care about",
        "detail": "Most basic tools scan a big square box \u2014 accidentally mixing nearby roads, roofs, and rivers into your crop score. SmartAgro clips the satellite image strictly to your drawn polygon boundary so only real farmland is measured.",
        "files": [
          "backend/server.py",
          "MapSelector.jsx"
        ]
      },
      {
        "title": "Adapts to Each Field Automatically",
        "subtitle": "Smarter than one-size-fits-all color cutoffs",
        "detail": "A lush rice paddy and a dry wheat field naturally have very different greenness values. Instead of rigid cutoffs, SmartAgro uses K-Means clustering to adapt its Healthy, Moderate, and Stressed zones to the specific field being scanned.",
        "files": [
          "backend/stress_detection.py"
        ]
      },
      {
        "title": "Multiple Health & Moisture Maps",
        "subtitle": "See plant vigour, soil effects, and water stress",
        "detail": "Generates clear color-coded maps for vegetation health, soil-adjusted greenness, and water content \u2014 giving users a quick visual picture of where irrigation or inspection is needed most.",
        "files": [
          "backend/stress_detection.py"
        ]
      },
      {
        "title": "Live Satellite OR Manual Upload",
        "subtitle": "Flexible and honest about what satellites can see",
        "detail": "Works either by fetching fresh cloud-free Sentinel-2 scenes in the background or by uploading local satellite bands directly. It also pairs scans with weather info and clearly communicates satellite limits rather than overpromising.",
        "files": [
          "backend/server.py"
        ]
      }
    ],
    "fileHighlights": [
      {
        "path": "backend/stress_detection.py",
        "purpose": "Computes crop health indices and groups zones with K-Means clustering."
      },
      {
        "path": "backend/server.py",
        "purpose": "FastAPI backend handling field validation, satellite searches, and uploads."
      },
      {
        "path": "frontend/src/components/MapSelector.jsx",
        "purpose": "Interactive satellite map where users draw custom farm boundaries."
      },
      {
        "path": "frontend/",
        "purpose": "Clean React 19 dashboard displaying maps, zone percentages, and weather."
      }
    ],
    "apiHighlights": [
      "Draw a custom field polygon on a satellite map and launch background analysis",
      "Upload your own Red and Near-Infrared satellite files for instant offline scans",
      "Poll job progress until all five color-coded crop health maps are ready",
      "Fetch local weather context and regional details for the selected farmland"
    ],
    "codeSnippet": {
      "caption": "Grouping every pixel inside the field polygon into Healthy, Moderate, and Stressed zones automatically with K-Means.",
      "code": "        veg_values = values[vegetation].reshape(-1, 1)\n        kmeans = KMeans(n_clusters=3, random_state=42, n_init=10).fit(veg_values)\n        \n        centers = kmeans.cluster_centers_.flatten()\n        sorted_indices = np.argsort(centers)\n        \n        low_center = centers[sorted_indices[0]]\n        med_center = centers[sorted_indices[1]]\n        high_center = centers[sorted_indices[2]]\n        \n        limits[\"stressed\"] = round(float((low_center + med_center) / 2), 3)\n        limits[\"healthy\"] = round(float((med_center + high_center) / 2), 3)\n        \n        stressed = vegetation & (values <= limits[\"stressed\"])\n        moderate = vegetation & (values > limits[\"stressed\"]) & (values <= limits[\"healthy\"])\n        healthy = vegetation & (values > limits[\"healthy\"])",
      "filename": "backend/stress_detection.py",
      "language": "python"
    },
    "relatedId": null,
    "extraDetails": "Live on Vercel with its Python geospatial API hosted on Render (and Docker-ready for Hugging Face Spaces)."
  },
  {
    "id": "metro-route-finder",
    "index": 11,
    "repoName": "metro-route-finder-",
    "title": "Delhi Metro Pathfinder",
    "fullTitle": "Delhi Metro Pathfinder \u2014 Interactive Transit Map & C++ Router",
    "tagline": "Find the fastest route, fewest line switches, and exact fare across 136 Delhi Metro stations \u2014 zero bloat.",
    "category": "Real-Time & Systems",
    "status": "Live \u00b7 Web + C++",
    "accent": "#DC2626",
    "visualType": "metro-graph",
    "shortDesc": "Zero-dependency Delhi Metro pathfinder uniting a C++14 BFS CLI with a transfer-aware Dijkstra web router and SVG transit map.",
    "summary": "A fast, clean transit project combining two implementations: a classic C++14 command-line route finder and a lightweight interactive web map built with zero npm packages. Pick any start and end station to see the shortest path, smart line transfers, estimated fare, nearby tourist spots, and even test a built-in transit wallet \u2014 all loading instantly.",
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
        "label": "Stations Mapped",
        "value": "136",
        "note": "Covers 6 major color corridors across the Delhi Metro network."
      },
      {
        "label": "Track Connections",
        "value": "137 Links",
        "note": "Connects every station and interchange cleanly in both directions."
      },
      {
        "label": "Tourist Landmarks",
        "value": "24 Places",
        "note": "Highlights popular heritage sites right along your metro route."
      },
      {
        "label": "External Packages",
        "value": "0",
        "note": "Pure C++14 and vanilla HTML/CSS/JavaScript \u2014 loads in a flash."
      }
    ],
    "architectureMermaid": "graph LR\n  Data[\"data.js (136 Stations, 8 Line Segments)\"] --> Graph[\"router.js (MetroGraph Adjacency Map)\"]\n  Graph --> Solver[\"Dijkstra and Hop-Cost Pathfinding\"]\n  Solver --> Fare[\"DMRC Fare Slab and Itinerary Engine\"]\n  App[\"app.js UI Controller\"] --> Solver\n  App --> SVG[\"1600x1120 SVG Map (Pan and Pinch-Zoom)\"]\n  App --> Guide[\"Tourist Guide (24 Landmarks)\"]\n  App --> Wallet[\"HarshPay Smart Card Simulator\"]\n  App --> Term[\"Retro C++ Terminal Emulator\"]\n  Txt[\"Flat Files (list.txt, line txt, paisa.txt)\"] --> Cpp[\"metro.cpp (C++14 BFS CLI)\"]",
    "chartTitle": "STATIONS COVERED BY METRO LINE",
    "visualDataPoints": [
      {
        "label": "Blue Line (Main)",
        "numeric": 43,
        "value": "43 stations"
      },
      {
        "label": "Yellow Line",
        "numeric": 34,
        "value": "34 stations"
      },
      {
        "label": "Red Line",
        "numeric": 21,
        "value": "21 stations"
      },
      {
        "label": "Violet Line",
        "numeric": 16,
        "value": "16 stations"
      },
      {
        "label": "Green Line (Main)",
        "numeric": 14,
        "value": "14 stations"
      },
      {
        "label": "Blue Branch (Vaishali)",
        "numeric": 8,
        "value": "8 stations"
      },
      {
        "label": "Airport Express",
        "numeric": 6,
        "value": "6 stations"
      }
    ],
    "pillars": [
      {
        "title": "Two Ways to Find the Best Route",
        "subtitle": "Classic C++ CLI + smart web pathfinder",
        "detail": "The C++14 program finds the fewest stops using Breadth-First Search, while the web app upgrades the routing with transfer-aware Dijkstra search \u2014 letting travelers balance shorter distance against fewer annoying line changes.",
        "files": [
          "metro.cpp",
          "router.js"
        ]
      },
      {
        "title": "Interactive Map Without Heavy Frameworks",
        "subtitle": "Pure SVG and vanilla JavaScript",
        "detail": "Instead of pulling in massive charting libraries, the entire color-coded metro map is drawn as crisp SVG paths. Routes light up immediately when you pick stations, keeping the app fast on any phone or laptop.",
        "files": [
          "data.js",
          "app.js",
          "style.css"
        ]
      },
      {
        "title": "Fares, Interchanges & Sightseeing",
        "subtitle": "Helpful everyday commuter details",
        "detail": "Alongside step-by-step directions, the app estimates trip fares, highlights where to switch lines, and suggests 24 notable tourist destinations linked to nearby metro stops.",
        "files": [
          "paisa.txt",
          "tourplace.txt",
          "app.js"
        ]
      },
      {
        "title": "Built to Last With Zero Dependencies",
        "subtitle": "Compile once or deploy anywhere",
        "detail": "With no fragile package versions to break over time, the web version deploys straight as a static Vercel site and the native C++ version compiles cleanly with a simple Makefile.",
        "files": [
          "Makefile",
          "index.html"
        ]
      }
    ],
    "fileHighlights": [
      {
        "path": "router.js",
        "purpose": "Finds optimal metro paths while accounting for line transfers."
      },
      {
        "path": "data.js",
        "purpose": "Stores all 136 stations, track links, line colors, and tourist landmarks."
      },
      {
        "path": "app.js",
        "purpose": "Connects user selections, fare calculations, and highlighted map routes."
      },
      {
        "path": "metro.cpp",
        "purpose": "Native C++14 command-line pathfinder built with classic graph search."
      },
      {
        "path": "Makefile",
        "purpose": "One-command build script for compiling the C++ CLI app."
      }
    ],
    "apiHighlights": [
      "Pick any two Delhi Metro stations to highlight the best route right on the SVG map",
      "Compare shortest-stop routes against routes with fewer line transfers",
      "Estimate ticket fares and browse 24 nearby tourist spots along the network",
      "Compile and run the classic C++14 terminal route finder locally with make"
    ],
    "codeSnippet": {
      "caption": "Transfer-aware route finding in plain JavaScript \u2014 weighing both stop count and the extra effort of changing lines.",
      "code": "      for (const edge of neighbors) {\n        const v = edge.node;\n        const line = edge.line;\n        \n        let cost = 1; // 1 station hop\n        if (mode === 'min_interchange') {\n          // If changing line, add a heavy penalty so pathfinder prefers staying on same line\n          if (currLine && currLine.id !== line.id) {\n            cost += 5; // transfer penalty\n          }\n        }\n\n        const alt = distances.get(u) + cost;\n        if (alt < distances.get(v)) {\n          distances.set(v, alt);\n          previous.set(v, u);\n          previousLine.set(v, line);\n          pq.push({ node: v, dist: alt, currentLine: line });\n        }\n      }",
      "filename": "router.js",
      "language": "javascript"
    },
    "relatedId": null,
    "extraDetails": "A great showcase of core computer science fundamentals \u2014 clean graph algorithms, zero unnecessary dependencies, and a fast interactive interface live on Vercel."
  },
  {
    "id": "axiom-v1",
    "index": 12,
    "repoName": "LLM2",
    "title": "Axiom v1 (114M)",
    "fullTitle": "Axiom v1 \u2014 First Custom 114M Language Model",
    "tagline": "My first end-to-end AI language model built from scratch in PyTorch and trained on 7.5 billion tokens.",
    "category": "AI & LLMs",
    "status": "Deployed \u00b7 v1",
    "accent": "#52525B",
    "visualType": "axiom-llm-v1",
    "shortDesc": "Custom 114M-parameter PyTorch GPT model trained on 7.5B tokens, served with FAISS/DuckDuckGo Hybrid RAG and FastAPI SSE.",
    "summary": "Before Axiom V2, there was Axiom v1 \u2014 my deep dive into understanding exactly how ChatGPT-style models work under the hood. I built a 114-million-parameter Transformer completely from scratch in PyTorch, trained it on 7.5 billion tokens of curated text and code, added document + web search so it could ground its answers in real facts, backed it with 24 automated tests, and shipped it with a live streaming web chat.",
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
        "label": "Model Size",
        "value": "114M",
        "note": "Compact GPT-style language model (12 layers) written from scratch in PyTorch."
      },
      {
        "label": "Training Volume",
        "value": "7.5B tokens",
        "note": "Heavily trained across five curated datasets of guides, code, facts, and books."
      },
      {
        "label": "Context Window",
        "value": "1,024 tokens",
        "note": "Reads and writes coherent passages of roughly 750 words at a time."
      },
      {
        "label": "Automated Tests",
        "value": "24 / 24 Pass",
        "note": "Full pytest suite checking attention, training, checkpoints, and text generation."
      }
    ],
    "architectureMermaid": "graph TD\n    UI[\"React 19 + Vite UI (App.jsx)\"] -->|\"POST /api/chat + Mode\"| API[\"FastAPI Server (main.py)\"]\n    API -->|\"mode: local\"| Local[\"LocalRetriever (FAISS + MiniLM-L6-v2)\"]\n    API -->|\"mode: web\"| Web[\"WebRetriever (DDGS + Wikipedia Fallback)\"]\n    Local --> Hybrid[\"HybridRetriever (Interleaved Top-K)\"]\n    Web --> Hybrid\n    Hybrid -->|\"Injected Context + Citations\"| Prompt[\"Chat Template + BPE Tokenizer (50,261 Vocab)\"]\n    Prompt --> Model[\"Axiom-114M GPT (GQA 3:1, RoPE, RMSNorm)\"]\n    Model -->|\"Top-K=50 SSE Token Stream\"| UI\n    Cron[\"GitHub Actions 6h Cron (keep_alive.py)\"] -.->|\"Heartbeat & Restart API\"| API",
    "chartTitle": "WHAT AXIOM V1 WAS TRAINED ON (7.5B TOKENS)",
    "visualDataPoints": [
      {
        "label": "Educational Web Articles",
        "numeric": 55,
        "value": "55% (4.13B)"
      },
      {
        "label": "Cleaned Source Code",
        "numeric": 20,
        "value": "20% (1.50B)"
      },
      {
        "label": "Wikipedia Encyclopedia",
        "numeric": 10,
        "value": "10% (0.75B)"
      },
      {
        "label": "Instruction & Chat Examples",
        "numeric": 10,
        "value": "10% (0.75B)"
      },
      {
        "label": "Books & Long-Form Reading",
        "numeric": 5,
        "value": "5% (0.38B)"
      }
    ],
    "pillars": [
      {
        "title": "A Compact Brain That Saves Memory",
        "subtitle": "Weight tying + smart shared attention",
        "detail": "Small models have to use every parameter wisely. By sharing weights between reading words in and predicting words out, plus sharing key/value attention heads, Axiom v1 cut memory overhead drastically while keeping generation sharp and coherent.",
        "files": [
          "axiom_model/models/model.py",
          "axiom_model/config/gpt_config.py"
        ]
      },
      {
        "title": "Two-Stage Training Process",
        "subtitle": "First learn language, then learn to chat",
        "detail": "Phase 1 taught the model grammar, code formatting, and reasoning patterns across 7.5 billion tokens. Phase 2 fine-tuned it on helpful question-and-answer examples so it could behave like a conversational assistant.",
        "files": [
          "axiom_model/scripts/train.py",
          "axiom_model/scripts/train_sft.py"
        ]
      },
      {
        "title": "Search + Citations to Reduce Guessing",
        "subtitle": "Grounded answers even at 114M scale",
        "detail": "Because a 114M model cannot memorize all of Wikipedia, Axiom v1 pairs local document search with live DuckDuckGo web lookup \u2014 letting the model pull real context before writing its answer.",
        "files": [
          "axiom_model/scripts/chat_rag.py"
        ]
      },
      {
        "title": "Tested, Containerized & Live",
        "subtitle": "Built like real software, not just a notebook",
        "detail": "Rather than stopping at a Jupyter notebook, I wrote 24 automated tests, packaged the FastAPI streaming backend in Docker, and deployed a clean web interface so anyone can chat with it live.",
        "files": [
          "axiom_model/tests/",
          "Dockerfile",
          "axiom_web/"
        ]
      }
    ],
    "fileHighlights": [
      {
        "path": "axiom_model/models/model.py",
        "purpose": "Core 12-layer GPT Transformer architecture with weight tying."
      },
      {
        "path": "axiom_model/config/gpt_config.py",
        "purpose": "Clean configuration controlling layer count, heads, and context size."
      },
      {
        "path": "axiom_model/scripts/train.py",
        "purpose": "Pretraining script that learns language from 7.5B tokens."
      },
      {
        "path": "axiom_model/scripts/chat_rag.py",
        "purpose": "Adds document and web search so answers stay grounded."
      },
      {
        "path": "axiom_model/tests/",
        "purpose": "24 pytest checks guarding correctness across every module."
      }
    ],
    "apiHighlights": [
      "Stream chat responses word-by-word with optional local document or live web lookup",
      "Run 24 automated tests verifying model layers, checkpoints, and text generation",
      "Launch Phase 1 pretraining or Phase 2 chat fine-tuning from reproducible scripts",
      "Deploy effortlessly with the included Dockerfile and live Vercel web UI"
    ],
    "codeSnippet": {
      "filename": "axiom_model/models/model.py",
      "language": "python",
      "caption": "Sharing the input and output word matrices (weight tying) cuts model size by ~30% while keeping word understanding consistent.",
      "code": "class GPT(nn.Module):\n    def __init__(self, config: GPTConfig):\n        super().__init__()\n        self.config = config\n        self.embeddings = GPTEmbeddings(config)\n        self.blocks = nn.ModuleList([Block(config) for _ in range(config.n_layers)])\n        self.ln_f = RMSNorm(config.d_model) if config.norm_type == \"rms_norm\" else nn.LayerNorm(config.d_model, bias=config.bias)\n        self.lm_head = nn.Linear(config.d_model, config.vocab_size, bias=False)\n        # Weight tying cuts ~30% params & enforces embedding/prediction symmetry\n        self.lm_head.weight = self.embeddings.wte.weight\n        self.apply(self._init_weights)\n\n    def _init_weights(self, module):\n        if isinstance(module, nn.Linear):\n            std = 0.02 * ((2 * self.config.n_layers) ** -0.5 if hasattr(module, 'RESIDUAL_SCALE_INIT') else 1.0)\n            torch.nn.init.normal_(module.weight, mean=0.0, std=std)"
    },
    "relatedId": "axiom-v2",
    "extraDetails": "Building Axiom v1 taught me the real mechanics behind modern LLMs \u2014 memory limits, tokenization, attention speed, and why data quality matters \u2014 laying the exact foundation for the 4\u00d7 larger Axiom V2 (476M)."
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
