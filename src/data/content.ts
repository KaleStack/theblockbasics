export interface ShortReel {
  id: string;
  episode: number;
  term: string;
  title: string;
  views: string;
  tag: string;
  duration: string;
  videoId: string;
  youtubeUrl: string;
  thumbnail: string;
  summary: string;
}

export const channelInfo = {
  name: "The Block Basics",
  handle: "@theblockbasics",
  youtubeUrl: "https://www.youtube.com/@theblockbasics",
  shortsUrl: "https://www.youtube.com/@theblockbasics/shorts",
  tagline: "We make crypto simple. 🚀",
  subheading:
    "Learn blockchain, Bitcoin, DeFi, and Web3 — without the hype. No jargon, just clear education. Your daily dose of crypto knowledge, simplified one word at a time.",
  avatar:
    "/the-block-basics.jpg",
};

export const shortsList: ShortReel[] = [
  {
    id: "ep-11",
    episode: 11,
    term: "Mining",
    title: "What is Mining? ⛏️ | Crypto Word of the Day 11",
    views: "330+ views",
    tag: "Security",
    duration: "0:58",
    videoId: "iJjhFpLKXwI",
    youtubeUrl: "https://www.youtube.com/shorts/iJjhFpLKXwI",
    thumbnail: "https://i.ytimg.com/vi/iJjhFpLKXwI/hqdefault.jpg",
    summary: "How computers solve mathematical puzzles to validate transactions and secure decentralized networks.",
  },
  {
    id: "ep-10",
    episode: 10,
    term: "Node",
    title: "What is Node? 🖥️ | Crypto Word of the Day 10",
    views: "60+ views",
    tag: "Network",
    duration: "0:54",
    videoId: "td0gpCnVTVE",
    youtubeUrl: "https://www.youtube.com/shorts/td0gpCnVTVE",
    thumbnail: "https://i.ytimg.com/vi/td0gpCnVTVE/hqdefault.jpg",
    summary: "The computers that keep an exact copy of the ledger and maintain network consensus worldwide.",
  },
  {
    id: "ep-9",
    episode: 9,
    term: "Hash",
    title: "What is Hash? 🧬 | Crypto Word of the Day 9",
    views: "140+ views",
    tag: "Cryptography",
    duration: "0:56",
    videoId: "QaqiN8PwpBg",
    youtubeUrl: "https://www.youtube.com/shorts/QaqiN8PwpBg",
    thumbnail: "https://i.ytimg.com/vi/QaqiN8PwpBg/hqdefault.jpg",
    summary: "A unique digital fingerprint for data that makes tampering with transactions virtually impossible.",
  },
  {
    id: "ep-8",
    episode: 8,
    term: "Block",
    title: "What is Block? 📦 | Crypto Word of the Day 8",
    views: "30+ views",
    tag: "Architecture",
    duration: "0:52",
    videoId: "aWTNuft42lw",
    youtubeUrl: "https://www.youtube.com/shorts/aWTNuft42lw",
    thumbnail: "https://i.ytimg.com/vi/aWTNuft42lw/hqdefault.jpg",
    summary: "A digital container holding verified transaction records, sealed with cryptographic stamps.",
  },
  {
    id: "ep-7",
    episode: 7,
    term: "Gas Fees",
    title: "What is Gas Fees? ⛽ | Crypto Word of the Day 7",
    views: "70+ views",
    tag: "Economics",
    duration: "0:59",
    videoId: "57b4IyvtPAw",
    youtubeUrl: "https://www.youtube.com/shorts/57b4IyvtPAw",
    thumbnail: "https://i.ytimg.com/vi/57b4IyvtPAw/hqdefault.jpg",
    summary: "The fuel needed to process and execute your transactions on blockchain networks.",
  },
  {
    id: "ep-6",
    episode: 6,
    term: "Transaction",
    title: "What is Transaction? 💸 | Crypto Word of the Day 6",
    views: "240+ views",
    tag: "Basics",
    duration: "0:55",
    videoId: "IxdSficwzuE",
    youtubeUrl: "https://www.youtube.com/shorts/IxdSficwzuE",
    thumbnail: "https://i.ytimg.com/vi/IxdSficwzuE/hqdefault.jpg",
    summary: "How digital value moves from sender to receiver across trustless peer-to-peer rails.",
  },
  {
    id: "ep-5",
    episode: 5,
    term: "Public Key",
    title: "What is a Public Key? 🔓 | Crypto Word of the Day 5",
    views: "50+ views",
    tag: "Security",
    duration: "0:50",
    videoId: "nkEQGYgQuYo",
    youtubeUrl: "https://www.youtube.com/shorts/nkEQGYgQuYo",
    thumbnail: "https://i.ytimg.com/vi/nkEQGYgQuYo/hqdefault.jpg",
    summary: "Your shareable digital address — like your email or bank account number — for receiving funds.",
  },
  {
    id: "ep-4",
    episode: 4,
    term: "Private Key",
    title: "What is a Private Key? 🗝️ | Crypto Word of the Day 4",
    views: "250+ views",
    tag: "Security",
    duration: "0:58",
    videoId: "8yyPNiDTgQc",
    youtubeUrl: "https://www.youtube.com/shorts/8yyPNiDTgQc",
    thumbnail: "https://i.ytimg.com/vi/8yyPNiDTgQc/hqdefault.jpg",
    summary: "Your ultra-secret digital password. Anyone with your private key controls your funds.",
  },
  {
    id: "ep-3",
    episode: 3,
    term: "Crypto Wallet",
    title: "What is a Crypto Wallet? 👛 | Crypto Word of the Day 3",
    views: "770+ views",
    tag: "Wallets",
    duration: "0:57",
    videoId: "FsjcURm9aCs",
    youtubeUrl: "https://www.youtube.com/shorts/FsjcURm9aCs",
    thumbnail: "https://i.ytimg.com/vi/FsjcURm9aCs/hqdefault.jpg",
    summary: "The tool that holds your keys, manages your balances, and interacts with Web3 apps.",
  },
  {
    id: "ep-2",
    episode: 2,
    term: "Cryptocurrency",
    title: "What is Cryptocurrency? 💰 | Crypto Word of the Day 2",
    views: "370+ views",
    tag: "Basics",
    duration: "0:59",
    videoId: "k-3A9GYx5wI",
    youtubeUrl: "https://www.youtube.com/shorts/k-3A9GYx5wI",
    thumbnail: "https://i.ytimg.com/vi/k-3A9GYx5wI/hqdefault.jpg",
    summary: "Digital money powered by cryptography, operating independently of central banks.",
  },
  {
    id: "ep-1",
    episode: 1,
    term: "Blockchain",
    title: "What is Blockchain? ⛓️ | Crypto Word of the Day 1",
    views: "500+ views",
    tag: "Basics",
    duration: "0:58",
    videoId: "vljf1RURxS0",
    youtubeUrl: "https://www.youtube.com/shorts/vljf1RURxS0",
    thumbnail: "https://i.ytimg.com/vi/vljf1RURxS0/hqdefault.jpg",
    summary: "A decentralized, distributed digital ledger that records transactions across thousands of machines.",
  },
];

export const topics = [
  {
    icon: "layers",
    title: "Blockchain Foundations",
    desc: "Blocks, chains, nodes, and hashes explained in plain English without math headaches.",
    count: "Episodes 1, 8, 9, 10",
  },
  {
    icon: "shield",
    title: "Keys & Security",
    desc: "Public vs private keys, passphrases, and keeping your assets safe from day one.",
    count: "Episodes 4, 5",
  },
  {
    icon: "wallet",
    title: "Wallets & Storage",
    desc: "Hot wallets, cold storage, and how your wallet actually connects to blockchains.",
    count: "Episode 3",
  },
  {
    icon: "coins",
    title: "Tokens & Gas Fees",
    desc: "Why networks charge gas, how transactions get mined, and how tokens differ.",
    count: "Episodes 2, 6, 7, 11",
  },
  {
    icon: "pickaxe",
    title: "Consensus & Mining",
    desc: "Proof of Work, Proof of Stake, and how decentralized computers agree on truth.",
    count: "Episode 11",
  },
] as const;

export const steps = [
  {
    step: "01",
    title: "Subscribe on YouTube",
    desc: "Hit subscribe on @theblockbasics so daily shorts appear in your feed.",
  },
  {
    step: "02",
    title: "Watch 1 Short Every Day",
    desc: "One 60-second 'Crypto Word of the Day'. Zero jargon, zero fluff.",
  },
  {
    step: "03",
    title: "Master Web3 Step-by-Step",
    desc: "Stack 30 words in 30 days. Understand the whole crypto landscape.",
  },
] as const;

export const benefits = [
  {
    icon: "message-circle-off",
    title: "Zero Jargon",
    desc: "Every technical term is translated into real-world analogies you already understand.",
  },
  {
    icon: "timer",
    title: "Under 60 Seconds",
    desc: "Designed for busy schedules — watch while having coffee or waiting in line.",
  },
  {
    icon: "heart-handshake",
    title: "Beginner First",
    desc: "No assumed knowledge. We start from ground zero with simple building blocks.",
  },
  {
    icon: "badge-check",
    title: "100% Free Education",
    desc: "No paid courses, no token shills, no paid signals. Pure education forever.",
  },
] as const;

export const faqs = [
  {
    q: "What is 'The Block Basics'?",
    a: "The Block Basics (@theblockbasics) is a YouTube channel focused on making blockchain and cryptocurrency concepts simple, accessible, and hype-free through daily 60-second shorts.",
  },
  {
    q: "What is the 'Crypto Word of the Day' series?",
    a: "It's a daily bite-sized video series where each episode explains one fundamental crypto term — such as Blockchain, Wallet, Private Key, Gas Fees, and Mining — in under 60 seconds.",
  },
  {
    q: "Do I need any technical background to understand?",
    a: "Not at all! Every video is made specifically for absolute beginners. We replace confusing cryptographic jargon with everyday analogies.",
  },
  {
    q: "Does The Block Basics give financial or investment advice?",
    a: "Never. The Block Basics produces strictly educational content. We do not promote coins, trading strategies, or financial schemes.",
  },
  {
    q: "Where can I watch all the shorts?",
    a: "You can watch all episodes right here in the interactive player, or directly on the official YouTube channel at youtube.com/@theblockbasics/shorts.",
  },
  {
    q: "How can I support the channel?",
    a: "Subscribe to @theblockbasics on YouTube, like the shorts, and share them with friends or family who want to learn crypto the right way!",
  },
] as const;

export const socials = [
  { name: "Website", handle: "theblockbasics.vercel.app", url: "https://theblockbasics.vercel.app/" },
  { name: "Facebook", handle: "facebook.com/theblockbasics", url: "https://facebook.com/theblockbasics" },
  { name: "Instagram", handle: "instagram.com/theblockbasics", url: "https://instagram.com/theblockbasics" },
  { name: "Pinterest", handle: "pinterest.com/theblockbasics", url: "https://pinterest.com/theblockbasics" },
  { name: "Threads", handle: "threads.com/theblockbasics", url: "https://threads.com/theblockbasics" },
  { name: "YouTube", handle: "youtube.com/@theblockbasics", url: "https://youtube.com/@theblockbasics?sub_confirmation=1" },
] as const;
