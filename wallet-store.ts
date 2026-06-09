"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { NFTMetadata } from "./x1-config";

export type ListedNFT = NFTMetadata & {
  listedPrice: string;
  seller: string;
  listedAt: number;
};

export type OwnedNFT = NFTMetadata & {
  purchasedAt: number;
  purchasePrice: string;
};

export type Transaction = {
  id: string;
  type: "mint" | "buy" | "sell" | "list" | "unlist" | "offer";
  nftId: number;
  nftName: string;
  price: string;
  from?: string;
  to?: string;
  timestamp: number;
  status: "pending" | "completed" | "failed";
};

export type Offer = {
  id: string;
  nftId: number;
  offerer: string;
  amount: string;
  timestamp: number;
  status: "pending" | "accepted" | "rejected" | "expired";
};

interface WalletState {
  // Connection
  address: string | null;
  balance: string;
  isConnecting: boolean;
  isConnected: boolean;
  
  // User data
  ownedNFTs: OwnedNFT[];
  listedNFTs: ListedNFT[];
  transactions: Transaction[];
  offers: Offer[];
  
  // Actions
  connect: () => Promise<void>;
  disconnect: () => void;
  
  // NFT Actions
  mintNFT: (nft: NFTMetadata, price: string) => Promise<boolean>;
  buyNFT: (nft: NFTMetadata | ListedNFT, price: string, seller?: string) => Promise<boolean>;
  listNFT: (nftId: number, price: string) => Promise<boolean>;
  unlistNFT: (nftId: number) => Promise<boolean>;
  makeOffer: (nftId: number, amount: string) => Promise<boolean>;
  acceptOffer: (offerId: string) => Promise<boolean>;
  
  // Marketplace data
  marketplaceListings: ListedNFT[];
  addMarketplaceListing: (listing: ListedNFT) => void;
  removeMarketplaceListing: (nftId: number) => void;
}

// Simulate wallet addresses
const generateAddress = () => {
  const chars = "0123456789abcdef";
  let addr = "0x";
  for (let i = 0; i < 40; i++) {
    addr += chars[Math.floor(Math.random() * chars.length)];
  }
  return addr;
};

export const useWalletStore = create<WalletState>()(
  persist(
    (set, get) => ({
      address: null,
      balance: "0",
      isConnecting: false,
      isConnected: false,
      ownedNFTs: [],
      listedNFTs: [],
      transactions: [],
      offers: [],
      marketplaceListings: [],

      connect: async () => {
        set({ isConnecting: true });
        
        // Simulate wallet connection delay
        await new Promise((resolve) => setTimeout(resolve, 1500));
        
        const address = generateAddress();
        const balance = (Math.random() * 500 + 100).toFixed(2);
        
        set({
          address,
          balance,
          isConnecting: false,
          isConnected: true,
        });
      },

      disconnect: () => {
        set({
          address: null,
          balance: "0",
          isConnecting: false,
          isConnected: false,
        });
      },

      mintNFT: async (nft, price) => {
        const { address, balance, ownedNFTs, transactions } = get();
        if (!address) return false;

        const priceNum = parseFloat(price.replace(" XNT", ""));
        const balanceNum = parseFloat(balance);
        
        if (balanceNum < priceNum) return false;

        // Simulate transaction
        await new Promise((resolve) => setTimeout(resolve, 2000));

        const newOwnedNFT: OwnedNFT = {
          ...nft,
          purchasedAt: Date.now(),
          purchasePrice: price,
        };

        const newTransaction: Transaction = {
          id: `tx_${Date.now()}`,
          type: "mint",
          nftId: nft.id,
          nftName: nft.name,
          price,
          to: address,
          timestamp: Date.now(),
          status: "completed",
        };

        set({
          balance: (balanceNum - priceNum).toFixed(2),
          ownedNFTs: [...ownedNFTs, newOwnedNFT],
          transactions: [newTransaction, ...transactions],
        });

        return true;
      },

      buyNFT: async (nft, price, seller) => {
        const { address, balance, ownedNFTs, transactions, marketplaceListings } = get();
        if (!address) return false;

        const priceNum = parseFloat(price.replace(" XNT", ""));
        const balanceNum = parseFloat(balance);
        
        if (balanceNum < priceNum) return false;

        await new Promise((resolve) => setTimeout(resolve, 2000));

        const newOwnedNFT: OwnedNFT = {
          ...nft,
          purchasedAt: Date.now(),
          purchasePrice: price,
        };

        const newTransaction: Transaction = {
          id: `tx_${Date.now()}`,
          type: "buy",
          nftId: nft.id,
          nftName: nft.name,
          price,
          from: seller || "marketplace",
          to: address,
          timestamp: Date.now(),
          status: "completed",
        };

        set({
          balance: (balanceNum - priceNum).toFixed(2),
          ownedNFTs: [...ownedNFTs, newOwnedNFT],
          transactions: [newTransaction, ...transactions],
          marketplaceListings: marketplaceListings.filter((l) => l.id !== nft.id),
        });

        return true;
      },

      listNFT: async (nftId, price) => {
        const { address, ownedNFTs, listedNFTs, transactions, marketplaceListings } = get();
        if (!address) return false;

        const nft = ownedNFTs.find((n) => n.id === nftId);
        if (!nft) return false;

        await new Promise((resolve) => setTimeout(resolve, 1500));

        const listing: ListedNFT = {
          ...nft,
          listedPrice: price,
          seller: address,
          listedAt: Date.now(),
        };

        const newTransaction: Transaction = {
          id: `tx_${Date.now()}`,
          type: "list",
          nftId,
          nftName: nft.name,
          price,
          from: address,
          timestamp: Date.now(),
          status: "completed",
        };

        set({
          ownedNFTs: ownedNFTs.filter((n) => n.id !== nftId),
          listedNFTs: [...listedNFTs, listing],
          marketplaceListings: [...marketplaceListings, listing],
          transactions: [newTransaction, ...transactions],
        });

        return true;
      },

      unlistNFT: async (nftId) => {
        const { address, listedNFTs, ownedNFTs, transactions, marketplaceListings } = get();
        if (!address) return false;

        const listing = listedNFTs.find((n) => n.id === nftId);
        if (!listing) return false;

        await new Promise((resolve) => setTimeout(resolve, 1000));

        const returnedNFT: OwnedNFT = {
          id: listing.id,
          name: listing.name,
          symbol: listing.symbol,
          description: listing.description,
          image: listing.image,
          edition: listing.edition,
          rank: listing.rank,
          floor: listing.floor,
          purchasedAt: listing.listedAt,
          purchasePrice: listing.listedPrice,
        };

        const newTransaction: Transaction = {
          id: `tx_${Date.now()}`,
          type: "unlist",
          nftId,
          nftName: listing.name,
          price: listing.listedPrice,
          from: address,
          timestamp: Date.now(),
          status: "completed",
        };

        set({
          listedNFTs: listedNFTs.filter((n) => n.id !== nftId),
          ownedNFTs: [...ownedNFTs, returnedNFT],
          marketplaceListings: marketplaceListings.filter((l) => l.id !== nftId),
          transactions: [newTransaction, ...transactions],
        });

        return true;
      },

      makeOffer: async (nftId, amount) => {
        const { address, offers, transactions } = get();
        if (!address) return false;

        await new Promise((resolve) => setTimeout(resolve, 1000));

        const newOffer: Offer = {
          id: `offer_${Date.now()}`,
          nftId,
          offerer: address,
          amount,
          timestamp: Date.now(),
          status: "pending",
        };

        const newTransaction: Transaction = {
          id: `tx_${Date.now()}`,
          type: "offer",
          nftId,
          nftName: `OG_APE #${String(nftId).padStart(3, "0")}`,
          price: amount,
          from: address,
          timestamp: Date.now(),
          status: "completed",
        };

        set({
          offers: [...offers, newOffer],
          transactions: [newTransaction, ...transactions],
        });

        return true;
      },

      acceptOffer: async (offerId) => {
        const { offers } = get();
        
        await new Promise((resolve) => setTimeout(resolve, 1500));

        set({
          offers: offers.map((o) =>
            o.id === offerId ? { ...o, status: "accepted" as const } : o
          ),
        });

        return true;
      },

      addMarketplaceListing: (listing) => {
        const { marketplaceListings } = get();
        set({ marketplaceListings: [...marketplaceListings, listing] });
      },

      removeMarketplaceListing: (nftId) => {
        const { marketplaceListings } = get();
        set({ marketplaceListings: marketplaceListings.filter((l) => l.id !== nftId) });
      },
    }),
    {
      name: "ogape-wallet-storage",
      partialize: (state) => ({
        address: state.address,
        balance: state.balance,
        isConnected: state.isConnected,
        ownedNFTs: state.ownedNFTs,
        listedNFTs: state.listedNFTs,
        transactions: state.transactions,
        offers: state.offers,
        marketplaceListings: state.marketplaceListings,
      }),
    }
  )
);
