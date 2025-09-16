// Сервис для работы с localStorage
export const storageService = {
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  get(key) {
    const val = localStorage.getItem(key);
    try {
      return JSON.parse(val);
    } catch {
      return val;
    }
  },
  remove(key) {
    localStorage.removeItem(key);
  }
};
