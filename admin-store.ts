"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type FeaturedNFT = {
  id: number;
  featuredAt: number;
};

export type AdminSettings = {
  floorPrice: string;
  mintPrice: string;
  mintEnabled: boolean;
  marketplaceEnabled: boolean;
  announcementText: string;
  announcementEnabled: boolean;
};

interface AdminState {
  // Authentication
  isAdmin: boolean;
  adminPassword: string;
  
  // Settings
  settings: AdminSettings;
  featuredNFTs: FeaturedNFT[];
  
  // Actions
  login: (password: string) => boolean;
  logout: () => void;
  updateSettings: (settings: Partial<AdminSettings>) => void;
  addFeaturedNFT: (nftId: number) => void;
  removeFeaturedNFT: (nftId: number) => void;
}

const DEFAULT_ADMIN_PASSWORD = "ogape444"; // Simple demo password

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({
      isAdmin: false,
      adminPassword: DEFAULT_ADMIN_PASSWORD,
      settings: {
        floorPrice: "40 XNT",
        mintPrice: "40 XNT",
        mintEnabled: true,
        marketplaceEnabled: true,
        announcementText: "Welcome to OG_APE X1 - The First OG on X1!",
        announcementEnabled: true,
      },
      featuredNFTs: [],

      login: (password) => {
        const { adminPassword } = get();
        if (password === adminPassword) {
          set({ isAdmin: true });
          return true;
        }
        return false;
      },

      logout: () => {
        set({ isAdmin: false });
      },

      updateSettings: (newSettings) => {
        const { settings } = get();
        set({ settings: { ...settings, ...newSettings } });
      },

      addFeaturedNFT: (nftId) => {
        const { featuredNFTs } = get();
        if (featuredNFTs.length >= 6) return;
        if (featuredNFTs.some((f) => f.id === nftId)) return;
        set({
          featuredNFTs: [
            ...featuredNFTs,
            { id: nftId, featuredAt: Date.now() },
          ],
        });
      },

      removeFeaturedNFT: (nftId) => {
        const { featuredNFTs } = get();
        set({
          featuredNFTs: featuredNFTs.filter((f) => f.id !== nftId),
        });
      },
    }),
    {
      name: "ogape-admin-storage",
    }
  )
);
