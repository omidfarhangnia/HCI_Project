"use client";

import { useSyncExternalStore } from "react";

export type ListingStatus = "active" | "closed" | "sold";

export type Listing = {
  id: string;
  title: string;
  description?: string;
  city: string;
  price: number;
  publishedAt: number;
  status: ListingStatus;
  statusChangedAt?: number;
};

type ListingData = {
  owned: Listing[];
  favorites: Listing[];
};

const STORAGE_KEY = "dastbedast:listings:v1";
const CHANGE_EVENT = "dastbedast:listings-change";
const DAY = 86_400_000;

let cachedRaw: string | null = null;
let cachedData: ListingData | null = null;
let memoryOnly = true;

function createDemoData(): ListingData {
  const now = Date.now();

  return {
    owned: [
      {
        id: "demo-owned-1",
        title: "میز تحریر چوبی با دو کشو",
        city: "تهران",
        price: 2_400_000,
        publishedAt: now - 3 * DAY,
        status: "active",
      },
      {
        id: "demo-owned-2",
        title: "هدفون بی‌سیم سونی",
        city: "تهران",
        price: 3_800_000,
        publishedAt: now - 8 * DAY,
        status: "closed",
        statusChangedAt: now - 2 * DAY,
      },
      {
        id: "demo-owned-3",
        title: "دوچرخه شهری سایز ۲۶",
        city: "تهران",
        price: 6_500_000,
        publishedAt: now - 14 * DAY,
        status: "sold",
        statusChangedAt: now - 5 * DAY,
      },
    ],
    favorites: [
      {
        id: "demo-favorite-1",
        title: "چراغ مطالعه فلزی",
        city: "کرج",
        price: 780_000,
        publishedAt: now - DAY,
        status: "active",
      },
      {
        id: "demo-favorite-2",
        title: "کتابخانه پنج‌طبقه",
        city: "تهران",
        price: 1_950_000,
        publishedAt: now - 6 * DAY,
        status: "closed",
        statusChangedAt: now - DAY,
      },
    ],
  };
}

function readListings(): ListingData {
  if (!memoryOnly) {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);

      if (raw !== cachedRaw || !cachedData) {
        const parsed = raw
          ? (JSON.parse(raw) as Partial<ListingData> | null)
          : null;
        cachedData =
          parsed &&
          Array.isArray(parsed.owned) &&
          Array.isArray(parsed.favorites)
            ? { owned: parsed.owned, favorites: parsed.favorites }
            : createDemoData();
        cachedRaw = raw;
      }
    } catch {
      memoryOnly = true;
    }
  }

  cachedData ??= createDemoData();
  return cachedData;
}

function writeListings(data: ListingData) {
  cachedData = data;
  cachedRaw = JSON.stringify(data);

  if (!memoryOnly) {
    try {
      window.localStorage.setItem(STORAGE_KEY, cachedRaw);
    } catch {
      memoryOnly = true;
    }
  }

  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(listener: () => void) {
  function handleStorage(event: StorageEvent) {
    if (event.key === STORAGE_KEY || event.key === null) listener();
  }

  window.addEventListener(CHANGE_EVENT, listener);
  window.addEventListener("storage", handleStorage);

  const initial = readListings();
  if (cachedRaw === null && !memoryOnly) writeListings(initial);

  return () => {
    window.removeEventListener(CHANGE_EVENT, listener);
    window.removeEventListener("storage", handleStorage);
  };
}

export function useListings() {
  return useSyncExternalStore(subscribe, readListings, () => null);
}

export function addOwnedListing(listing: Listing) {
  const data = readListings();
  writeListings({
    ...data,
    owned: [listing, ...data.owned.filter((item) => item.id !== listing.id)],
  });
}

export function setFavorite(listing: Listing, saved: boolean) {
  const data = readListings();
  const remaining = data.favorites.filter((item) => item.id !== listing.id);

  writeListings({
    ...data,
    favorites: saved ? [listing, ...remaining] : remaining,
  });
}

export function setListingStatus(id: string, status: ListingStatus) {
  const data = readListings();
  const listing = data.owned.find((item) => item.id === id);
  if (!listing || listing.status === status) return;

  const updated = { ...listing, status, statusChangedAt: Date.now() };

  writeListings({
    owned: data.owned.map((item) => (item.id === id ? updated : item)),
    favorites: data.favorites.map((item) => (item.id === id ? updated : item)),
  });
}
