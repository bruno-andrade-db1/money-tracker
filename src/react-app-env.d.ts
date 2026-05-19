/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly MODE: string;
  readonly BASE_URL: string;
  readonly PROD: boolean;
  readonly DEV: boolean;
  readonly VITE_DEMO_HOST?: string;
  readonly VITE_DEMO_DB_ACCOUNTS?: string;
  readonly VITE_DEMO_DB_SETTINGS?: string;
  readonly VITE_DEMO_DB_TAGS?: string;
  readonly VITE_DEMO_DB_TRANSACTIONS?: string;
  readonly VITE_XCHANGE_URL?: string;
  readonly [key: string]: string | boolean | undefined;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
