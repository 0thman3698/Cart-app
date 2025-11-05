import { createContext, useState } from "react";
export const ProductsContext = createContext();

function ProductsProvider({ children }) {
  const [products, setProducts] = useState([
    { id: 1, title: "product1" },
    { id: 2, title: "product2" },
    { id: 3, title: "product3" },
  ]);

  return (
    <ProductsContext.Provider value={products}>
      {children}
    </ProductsContext.Provider>
  );
}

export default ProductsProvider;
