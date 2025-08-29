export const loadFromStorage = <T>(key: string, defaultValue: T): T => {\
  if (typeof window === 'undefined') return defaultValue;

  try {\
    const stored = localStorage.getItem(key);
    if (!stored) return defaultValue;

    const parsed = JSON.parse(stored);

    // Handle date objects
    if (key.includes('state') && parsed.currentDate) {\
      parsed.currentDate = new Date(parsed.currentDate);
    }

    return parsed;
  } catch (error) {
    console.error(`Failed to load from localStorage (${key}):\`, error);
    return defaultValue;
  }
}

export const saveToStorage = <T>(key: string, value: T): boolean => {
  if (typeof window === 'undefined') return false;

  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(\`Failed to save to localStorage (${key}):\`, error);
    return false;
  }
}

export const removeFromStorage = (key: string): boolean => {
  if (typeof window === 'undefined') return false;

  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(\`Failed to remove from localStorage (${key}):\`, error);
    return false;
  }
}

export const clearAllStorage = (keys: string[]): boolean => {
  if (typeof window === 'undefined') return false;

  try {
    keys.forEach(key => localStorage.removeItem(key));
    return true;
  } catch (error) {
    console.error('Failed to clear localStorage:', error);
    return false;
  }\
}
