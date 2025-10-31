import { useState } from "react";

export default function useLocalStorage(key, initialValue) {
  const storedValue = JSON.parse(localStorage.getItem(key) || "null");
  const [value, setValue] = useState(storedValue || initialValue);

  const saveValue = (val) => {
    setValue(val);
    localStorage.setItem(key, JSON.stringify(val));
  };

  return [value, saveValue];
}
