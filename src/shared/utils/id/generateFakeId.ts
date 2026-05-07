export const generateFakeId = (): string => {
  return `tmp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
};

export const generateResourceId = (): string => {
  return `${crypto.randomUUID()}`;
};