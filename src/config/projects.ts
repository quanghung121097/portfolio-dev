export const PROJECT_KEYS = [
  "xpcs",
  "vuongkimbao",
  "heva",
  "vanecom",
  "coolmate",
  "jindo",
  "adstart",
  "onsight",
  "tobilaphone",
  "bizfly",
  "remoteoffer",
] as const;

/** Shown as the large case study above the project lists. */
export const SPOTLIGHT_PROJECT_KEY = "xpcs" as const;

export const FEATURED_PROJECT_KEYS = [
  "coolmate",
  "heva",
  "vuongkimbao",
  "bizfly",
] as const;

export type ProjectKey = (typeof PROJECT_KEYS)[number];

export const projectUrls: Partial<Record<ProjectKey, string>> = {
  // vanecom: "https://vanecom.vn",
  heva: "https://apps.apple.com/vn/app/heva-c%E1%BA%AFt-t%C3%B3c-m%E1%BA%B9-b%C3%A9-t%E1%BA%A1i-nh%C3%A0/id6753140475",
  vuongkimbao:
    "https://apps.apple.com/vn/app/v%C6%B0%C6%A1ng-kim-b%E1%BA%A3o/id6754622962?l=vi",
  adstart: "https://jp.ad-start.ai",
  bizfly: "https://bizfly.vn",
  remoteoffer: "https://remote-jobs.jp",
  coolmate: "https://www.coolmate.me",
};

export const spotlightStoreUrls = {
  appStore: "https://apps.apple.com/vn/app/id6767588933",
  googlePlay:
    "https://play.google.com/store/apps/details?id=com.app.atl.logistic",
} as const;
