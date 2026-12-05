/**
 * 浏览器本地 IndexedDB 静默暂存工具（0 服务器存储成本）。
 * 仅用于防止用户手滑刷新页面时丢失刚刚上传或生成的底图/角色参考图；
 * 任何浏览器隐私模式或配额限制错误均静默忽略，不影响主流程。
 */
const DB_NAME = "folio-studio-local";
const STORE_NAME = "assets";

export interface CachedAsset {
  src: string;
  name: string;
  /** true 表示 AI 一步直出的完整设计感成品封面（满幅渲染，不再叠加 Canvas 模板色块与重复文字）。 */
  direct?: boolean;
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("indexedDB unavailable"));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveLocalAsset(key: "base" | "charRef", asset: CachedAsset | null): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      if (asset) store.put(asset, key);
      else store.delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // 无痕模式或禁用存储时静默跳过
  }
}

export async function loadLocalAsset(key: "base" | "charRef"): Promise<CachedAsset | null> {
  try {
    const db = await openDb();
    const result = await new Promise<CachedAsset | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve((req.result as CachedAsset | undefined) ?? null);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return result;
  } catch {
    return null;
  }
}
