// storage.js
let isPrivate = null;

const detectPrivateMode = async () => {
  if (isPrivate !== null) return isPrivate; // Cache the result
  try {
    sessionStorage.setItem('test', '1');
    sessionStorage.removeItem('test');
    isPrivate = false;
  } catch (e) {
    isPrivate = true;
  }
  return isPrivate;
};

const memoryStorage = {};

export const storage = {
  getItem: async (key) => {
    if (await detectPrivateMode()) {
      return memoryStorage[key];
    }
    return sessionStorage.getItem(key);
  },
  setItem: async (key, value) => {
    if (await detectPrivateMode()) {
      memoryStorage[key] = value;
    } else {
      sessionStorage.setItem(key, value);
    }
  },
  removeItem: async (key) => {
    if (await detectPrivateMode()) {
      delete memoryStorage[key];
    } else {
      sessionStorage.removeItem(key);
    }
  },
};
