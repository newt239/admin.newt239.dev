// YYYY-MM-DD / YYYY-MM をスラッシュ区切りで表示する
export const formatDate = (value: string) => value.replaceAll("-", "/");

// D1 の CURRENT_TIMESTAMP はタイムゾーンなしの UTC で返る
export const formatDateTime = (value: string) =>
  new Date(value.includes("T") ? value : `${value.replace(" ", "T")}Z`).toLocaleString("ja-JP", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Tokyo",
  });

export const formatBytes = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.round(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
