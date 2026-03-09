// Mock cryptocurrency data
export const cryptoData = [
  {
    id: 1,
    name: "Bitcoin",
    symbol: "BTC",
    price: 62453.28,
    change: 2.45,
    marketCap: 1228000000000,
    volume24h: 28500000000,
    rank: 1,
    description: "Bitcoin is the first decentralized cryptocurrency, created in 2009 by an unknown person or group using the name Satoshi Nakamoto. It operates without a central bank or single administrator and uses peer-to-peer technology to function.",
    image: "https://assets.coingecko.com/coins/images/1/small/bitcoin.png",
    priceHistory: [
      { time: '00:00', price: 61000 },
      { time: '04:00', price: 61200 },
      { time: '08:00', price: 61800 },
      { time: '12:00', price: 62100 },
      { time: '16:00', price: 61900 },
      { time: '20:00', price: 62300 },
      { time: '24:00', price: 62453 }
    ]
  },
  {
    id: 2,
    name: "Ethereum",
    symbol: "ETH",
    price: 3456.78,
    change: 1.82,
    marketCap: 415000000000,
    volume24h: 15200000000,
    rank: 2,
    description: "Ethereum is a decentralized, open-source blockchain with smart contract functionality. It is the second-largest cryptocurrency by market capitalization after Bitcoin. Ethereum enables developers to build and deploy decentralized applications.",
    image: "https://assets.coingecko.com/coins/images/279/small/ethereum.png",
    priceHistory: [
      { time: '00:00', price: 3380 },
      { time: '04:00', price: 3400 },
      { time: '08:00', price: 3420 },
      { time: '12:00', price: 3440 },
      { time: '16:00', price: 3430 },
      { time: '20:00', price: 3450 },
      { time: '24:00', price: 3456 }
    ]
  },
  {
    id: 3,
    name: "Tether",
    symbol: "USDT",
    price: 1.0,
    change: 0.01,
    marketCap: 95000000000,
    volume24h: 45000000000,
    rank: 3,
    description: "Tether is a stablecoin cryptocurrency pegged to the value of the US dollar. It provides the stability of the US dollar with the advantages of cryptocurrency transactions.",
    image: "https://assets.coingecko.com/coins/images/325/small/Tether.png",
    priceHistory: [
      { time: '00:00', price: 1.0 },
      { time: '04:00', price: 1.0 },
      { time: '08:00', price: 1.0 },
      { time: '12:00', price: 1.0 },
      { time: '16:00', price: 1.0 },
      { time: '20:00', price: 1.0 },
      { time: '24:00', price: 1.0 }
    ]
  },
  {
    id: 4,
    name: "BNB",
    symbol: "BNB",
    price: 587.32,
    change: -1.23,
    marketCap: 87000000000,
    volume24h: 1800000000,
    rank: 4,
    description: "BNB is the native cryptocurrency of the Binance ecosystem. Initially launched as an ERC-20 token on Ethereum, it later migrated to Binance Chain. It is used to pay for trading fees on the Binance exchange.",
    image: "https://assets.coingecko.com/coins/images/825/small/bnb-icon2_2x.png",
    priceHistory: [
      { time: '00:00', price: 595 },
      { time: '04:00', price: 592 },
      { time: '08:00', price: 590 },
      { time: '12:00', price: 588 },
      { time: '16:00', price: 589 },
      { time: '20:00', price: 586 },
      { time: '24:00', price: 587 }
    ]
  },
  {
    id: 5,
    name: "Solana",
    symbol: "SOL",
    price: 142.56,
    change: 3.67,
    marketCap: 62000000000,
    volume24h: 3200000000,
    rank: 5,
    description: "Solana is a high-performance blockchain supporting builders around the world creating crypto apps. It is known for its fast transaction speeds and low fees, making it popular for DeFi and NFT applications.",
    image: "https://assets.coingecko.com/coins/images/4128/small/solana.png",
    priceHistory: [
      { time: '00:00', price: 137 },
      { time: '04:00', price: 139 },
      { time: '08:00', price: 141 },
      { time: '12:00', price: 140 },
      { time: '16:00', price: 141 },
      { time: '20:00', price: 142 },
      { time: '24:00', price: 142.56 }
    ]
  },
  {
    id: 6,
    name: "XRP",
    symbol: "XRP",
    price: 0.5234,
    change: -0.45,
    marketCap: 28000000000,
    volume24h: 1500000000,
    rank: 6,
    description: "XRP is the native digital asset of the XRP Ledger, an open-source, permissionless and decentralized blockchain technology. It is designed to be a bridge currency for fast and low-cost cross-border transactions.",
    image: "https://assets.coingecko.com/coins/images/44/small/xrp-symbol-white-128.png",
    priceHistory: [
      { time: '00:00', price: 0.53 },
      { time: '04:00', price: 0.528 },
      { time: '08:00', price: 0.525 },
      { time: '12:00', price: 0.522 },
      { time: '16:00', price: 0.524 },
      { time: '20:00', price: 0.522 },
      { time: '24:00', price: 0.5234 }
    ]
  },
  {
    id: 7,
    name: "Cardano",
    symbol: "ADA",
    price: 0.4523,
    change: 1.12,
    marketCap: 16000000000,
    volume24h: 450000000,
    rank: 7,
    description: "Cardano is a proof-of-stake blockchain platform that says its goal is to allow 'changemakers, innovators and visionaries' to bring about positive global change.",
    image: "https://assets.coingecko.com/coins/images/975/small/cardano.png",
    priceHistory: [
      { time: '00:00', price: 0.445 },
      { time: '04:00', price: 0.448 },
      { time: '08:00', price: 0.450 },
      { time: '12:00', price: 0.449 },
      { time: '16:00', price: 0.451 },
      { time: '20:00', price: 0.453 },
      { time: '24:00', price: 0.4523 }
    ]
  },
  {
    id: 8,
    name: "Dogecoin",
    symbol: "DOGE",
    price: 0.1234,
    change: 4.56,
    marketCap: 17500000000,
    volume24h: 1800000000,
    rank: 8,
    description: "Dogecoin is a cryptocurrency created by software engineers Billy Markus and Jackson Palmer, who decided to create a payment system that is instant, fun, and free from traditional banking fees.",
    image: "https://assets.coingecko.com/coins/images/5/small/dogecoin.png",
    priceHistory: [
      { time: '00:00', price: 0.118 },
      { time: '04:00', price: 0.120 },
      { time: '08:00', price: 0.121 },
      { time: '12:00', price: 0.122 },
      { time: '16:00', price: 0.121 },
      { time: '20:00', price: 0.123 },
      { time: '24:00', price: 0.1234 }
    ]
  }
];

// Format currency
export const formatCurrency = (value) => {
  if (value >= 1e12) {
    return `$${(value / 1e12).toFixed(2)}T`;
  } else if (value >= 1e9) {
    return `$${(value / 1e9).toFixed(2)}B`;
  } else if (value >= 1e6) {
    return `$${(value / 1e6).toFixed(2)}M`;
  } else if (value >= 1e3) {
    return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  } else {
    return `$${value.toFixed(4)}`;
  }
};

// Format price based on value
export const formatPrice = (price) => {
  if (price >= 1000) {
    return `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  } else if (price >= 1) {
    return `$${price.toFixed(2)}`;
  } else {
    return `$${price.toFixed(4)}`;
  }
};
