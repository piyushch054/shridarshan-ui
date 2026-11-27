import { createContext, useContext, useState } from "react";

const BagContext = createContext(null);

export function BagProvider({ children }) {
  const [bag, setBag] = useState([
    { id: "bag-sample-1", quantity: 1 },
    { id: "bag-sample-2", quantity: 1 },
  ]);

  function addToBag(ids) {
    setBag((current) => {
      const next = [...current];
      ids.forEach((id) => {
        const index = next.findIndex((item) => item.id === id);
        if (index === -1) next.push({ id, quantity: 1 });
        else next[index] = { ...next[index], quantity: next[index].quantity + 1 };
      });
      return next;
    });
  }

  return <BagContext.Provider value={{ bag, setBag, addToBag }}>{children}</BagContext.Provider>;
}

export function useBag() {
  return useContext(BagContext);
}
