import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { addProduct, fetchProductById, updateProduct } from '../redux/actions/productActions';
import { toast } from 'react-toastify';




const AddEdit = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const selectedProduct = useSelector(state => state.productReducer.selectedProduct);

  const [productData, setProductData] = useState({
    name: '',
    description: '',
    imageUrl: '',
    price: 0,
    instock: true
  });

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(id));
    }
  }, [id, dispatch]);

  useEffect(() => {
    if (id && selectedProduct) {
      setProductData({
        name: selectedProduct.name,
        description: selectedProduct.description,
        imageUrl: selectedProduct.imageUrl,
        price: selectedProduct.price,
        instock: selectedProduct.instock
      });
    }
  }, [selectedProduct, id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProductData((prevData) => ({ 
      ...prevData, 
      [name]: type === 'checkbox' ? checked : value 
    }));
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (productData.name && productData.description && productData.imageUrl && productData.price>0) {
      if (id) {
        dispatch(updateProduct(id, productData));
      } else {
        dispatch(addProduct(productData));
      }
      navigate('/products');
    } else {
      toast.error('Please fill in all fields correctly.');}
  }

  return (
        <Form className='mt-4 w-50 mx-auto' onSubmit={handleSubmit}>
      <Form.Group className="mb-3" >
        <Form.Label>Name</Form.Label>
        <Form.Control type="text" name="name" value={productData.name} onChange={handleChange} />
      </Form.Group>

      <Form.Group className="mb-3" >
        <Form.Label>Description</Form.Label>
        <Form.Control as="textarea" rows={3} name="description" value={productData.description} onChange={handleChange} />
      </Form.Group>

            <Form.Group className="mb-3" >
        <Form.Label>ImageUrl</Form.Label>
        <Form.Control type="text" name="imageUrl" value={productData.imageUrl} onChange={handleChange} />
      </Form.Group>

      <Form.Group className="mb-3" >
        <Form.Label>Price</Form.Label>
        <Form.Control type="number" name="price" value={productData.price} onChange={handleChange} />
      </Form.Group>

      <Form.Group className="mb-3" >
        <Form.Label>In Stock</Form.Label>
        <Form.Check type="checkbox" name="instock" checked={productData.instock} onChange={handleChange} />
      </Form.Group> 

      <Button variant="primary" type="submit">
        {id ? 'update' : 'create'}
      </Button>


    </Form>

  )
}

export default AddEdit
