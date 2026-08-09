export function withDefinedOnly<T>(onChange: (value: T) => void) {
  return (value: T | undefined) => {
    if (value !== undefined) onChange(value);
  };
}