import { BASE_BACKEND_URL } from "@/lib/http-client";

export const getAssetURL = (assetURL: string) => `${BASE_BACKEND_URL}/${assetURL}`;
