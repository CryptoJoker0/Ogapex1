export const X1_CONFIG = {
  project: "OG_APE X1",
  chain: "X1",
  rpc: "https://rpc.mainnet.x1.xyz",
  collection: "OG_APE X1",
  tagline: "THE FIRST OG ON X1",
  supply: 23,
  floorPrice: "40 XNT",
  currency: "XNT",
  marketplaceStatus: "x1-ready",
  wallets: ["Phantom", "Backpack", "X1-compatible wallets"],
  mintPrice: "40 XNT",
  contractAddress: "PENDING_REAL_CONTRACT_OR_PROGRAM_ADDRESS",
  xLink: "https://x.com/OGAPE_X1",
  nftProgramAddress: "CYCevzcYffJ7PK2fRTfJidsRa9eNF8XcMSdM2vvjijWR",
  marketplaceProgramAddress: "CgyjeoroPAcYePuMK1qUjnXQVhdLpgauU89gVHQ4GmhF",
  mintAuthority: "CaAkcqGgJMys2AULmGq9PiekrapUNH49bxSYyztQW6UY",
} as const;

export type NFTMetadata = {
  id: number;
  name: string;
  symbol: string;
  description: string;
  image: string;
  edition: string;
  rank: string;
  floor: string;
};

export const NFT_COLLECTION: NFTMetadata[] = [
  { id: 1, name: "OG_APE #001", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft001.jpg", edition: "1/23", rank: "The Boss", floor: "40 XNT" },
  { id: 2, name: "OG_APE #002", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft002.jpg", edition: "2/23", rank: "Bandana OG", floor: "40 XNT" },
  { id: 3, name: "OG_APE #003", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft003.jpg", edition: "3/23", rank: "Purple Prime", floor: "40 XNT" },
  { id: 4, name: "OG_APE #004", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft004.jpg", edition: "4/23", rank: "Stealth OG", floor: "40 XNT" },
  { id: 5, name: "OG_APE #005", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft005.jpg", edition: "5/23", rank: "Gold Blood", floor: "40 XNT" },
  { id: 6, name: "OG_APE #006", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft006.jpg", edition: "6/23", rank: "X1 Hunter", floor: "40 XNT" },
  { id: 7, name: "OG_APE #007", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft007.jpg", edition: "7/23", rank: "OG Shade", floor: "40 XNT" },
  { id: 8, name: "OG_APE #008", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft008.jpg", edition: "8/23", rank: "Limited Alpha", floor: "40 XNT" },
  { id: 9, name: "OG_APE #009", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft009.jpg", edition: "9/23", rank: "Black Coat", floor: "40 XNT" },
  { id: 10, name: "OG_APE #010", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft010.jpg", edition: "10/23", rank: "Red Hood", floor: "40 XNT" },
  { id: 11, name: "OG_APE #011", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft011.jpg", edition: "11/23", rank: "Prime Face", floor: "40 XNT" },
  { id: 12, name: "OG_APE #012", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft012.jpg", edition: "12/23", rank: "Night Rider", floor: "40 XNT" },
  { id: 13, name: "OG_APE #013", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft013.jpg", edition: "13/23", rank: "OG Soldier", floor: "40 XNT" },
  { id: 14, name: "OG_APE #014", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft014.jpg", edition: "14/23", rank: "Golden Cap", floor: "40 XNT" },
  { id: 15, name: "OG_APE #015", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft015.jpg", edition: "15/23", rank: "Street King", floor: "40 XNT" },
  { id: 16, name: "OG_APE #016", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft016.jpg", edition: "16/23", rank: "Rare Smoke", floor: "40 XNT" },
  { id: 17, name: "OG_APE #017", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft017.jpg", edition: "17/23", rank: "Elite Ape", floor: "40 XNT" },
  { id: 18, name: "OG_APE #018", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft018.jpg", edition: "18/23", rank: "Chain Boss", floor: "40 XNT" },
  { id: 19, name: "OG_APE #019", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft019.jpg", edition: "19/23", rank: "X1 Native", floor: "40 XNT" },
  { id: 20, name: "OG_APE #020", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft020.jpg", edition: "20/23", rank: "Old Money", floor: "40 XNT" },
  { id: 21, name: "OG_APE #021", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft021.jpg", edition: "21/23", rank: "Big Boy", floor: "40 XNT" },
  { id: 22, name: "OG_APE #022", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft022.jpg", edition: "22/23", rank: "The Origin", floor: "40 XNT" },
  { id: 23, name: "OG_APE #023", symbol: "OGAPE", description: "OG_APE THE FIRST OG ON X1. Built only for the big boys and OG on X1. Limited edition 23-piece collection.", image: "/assets/nft023.jpg", edition: "23/23", rank: "Final OG", floor: "40 XNT" },
];
