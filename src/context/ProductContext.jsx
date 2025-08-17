import { createContext,useState,useEffect, useContext } from "react";

export const ProductContext = createContext();

export function ProductProvider({children}){
    const [products,setProducts ] = useState([])
  const [loading,setLoading] =useState(true)
  const [error,setError] = useState()
  
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/api/products"); 
        if (!response.ok) throw new Error("Could not fetch products");
        const data = await response.json();
        console.log(data);
        setProducts(data);
      } catch (err) {
        console.log(err.message);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts(); 
  }, []);
  return(
    <ProductContext.Provider value={{products,loading,error,products}} >
        {children}
    </ProductContext.Provider>
    
  );
}
export function useProduct(){
    return(
        useContext(ProductContext)
    )
}


