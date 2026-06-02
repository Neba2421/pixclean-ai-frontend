export const API_URL =
import.meta.env.VITE_API_URL ||
"http://localhost:8000";

export const APP_NAME =
import.meta.env.VITE_APP_NAME ||
"PixClean AI";

export const ENABLE_ANALYTICS =
import.meta.env.VITE_ENABLE_ANALYTICS === "true";

export const MAX_UPLOAD_SIZE =
5 * 1024 * 1024;
