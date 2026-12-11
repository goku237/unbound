const KEY = "unbound_vault_v1";

export function getVault() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveVaultItem(item) {
  const items = getVault();
  items.unshift({ ...item, id: item.id || `${Date.now()}` });
  localStorage.setItem(KEY, JSON.stringify(items.slice(0, 20)));
  return items;
}

export function clearVault() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEY);
}
