import { useCart } from "../context/CardContext";
const ProductCard = ({product}) => {
    const {addToCart} = useCart() 
    return (   
       <div key={product.id} className='bg-white flex flex-col rounded-lg shadow- p-4'>
        <img src={product.image} alt={product.name} className='h-full object-cover rounded mb-4'/>
        <h2 className='text-xl font-semi-bold'>{product.name}</h2>
        <p className='text-gray-500 text-sm mb-2'>{product.description}</p>
        <p className='font-bold text-lg'>${product.price}</p>
        <button onClick={()=>addToCart(product)} className="px-4 bg-blue-600 text-white mt-3 py-2 transition hover:bg-blue-700 rounded-sm">Add To Cart</button>
       </div> 
    );
}
 
export default ProductCard;