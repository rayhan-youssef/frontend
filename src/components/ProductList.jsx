import { useEffect } from 'react';
import { useDispatch , useSelector} from 'react-redux';
import { fetchProducts } from '../redux/actions/productActions';
import Product from './Product';




const ProductList = () => {

  const products =useSelector(state => state.productReducer.products);
  const loading = useSelector(state => state.productReducer.loading);

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch (fetchProducts());
  },[dispatch])


  return (
    <div>
      {loading ? (
        <p>Loading products...</p>
      ) : products.length === 0 ? (
        <p>No products available.</p>
      ) : (
        <div className='product-list'>
          {products.map((product) => (
            <Product key={product._id} {...product} />
          ))}</div>
        
      )}
    </div>
  )
}
export default ProductList

