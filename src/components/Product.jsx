import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useDispatch } from 'react-redux';
import { deleteProduct, fetchProductById, updateProduct } from '../redux/actions/productActions';
import Modal from 'react-bootstrap/Modal';
import { useEffect, useState } from 'react';
import Form from 'react-bootstrap/Form';
import { useSelector } from 'react-redux';




const Product = ({ name, price, imageUrl, description , instock, _id}) => {
  const dispatch = useDispatch();
  const fetchedProduct = useSelector(state => state.productReducer.Product);

  
    const [product, setProduct] = useState(
      {
        name: fetchedProduct ? fetchedProduct.name : '',
        description: fetchedProduct ? fetchedProduct.description : '',
        imageUrl: fetchedProduct ? fetchedProduct.imageUrl : '',
        price: fetchedProduct ? fetchedProduct.price : 0,
        instock: fetchedProduct ? fetchedProduct.instock : true
      }
    );

    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);


    const [showUpdate, setShowUpdate] = useState(false);
    const handleCloseUpdate = () => setShowUpdate(false);
    const handleShowUpdate = () => setShowUpdate(true);


      const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProduct((prevData) => ({ 
      ...prevData, 
      [name]: type === 'checkbox' ? checked : value 
    }));
  }

  useEffect(() => {
    if (fetchedProduct && showUpdate) {
      setProduct({
        name: fetchedProduct.name || '',
        description: fetchedProduct.description || '',
        imageUrl: fetchedProduct.imageUrl || '',
        price: fetchedProduct.price || 0,
        instock: fetchedProduct.instock || true
      });
    }
  }, [fetchedProduct, showUpdate]);

  return (
    <>
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={imageUrl} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          {description}
          
          <br />
          Price: ${price}
          <br />
          {instock ? 'In Stock' : 'Out of Stock'}

        </Card.Text>
      </Card.Body>
      <Card.Footer>
        <Button variant="success" onClick={() => { handleShowUpdate() ;dispatch(fetchProductById(_id))}}>Update</Button>
        <Button variant="danger" className='ms-2' onClick={handleShow}>Delete</Button>


      </Card.Footer>
    </Card>
          <Modal show={show} onHide={handleClose}>
        <Modal.Body>Do you really want to delete this product?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="danger" onClick={() => dispatch(deleteProduct(_id))}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>


      <Modal show={showUpdate}
       onHide={handleCloseUpdate}
       backdrop="static"
       keyboard={false}
       >
        <Modal.Body>
      <Form >
      <Form.Group className="mb-3" >
        <Form.Label>Name</Form.Label>
        <Form.Control type="text" name="name" value={product.name} onChange={handleChange} />
      </Form.Group>

      <Form.Group className="mb-3" >
        <Form.Label>Description</Form.Label>
        <Form.Control as="textarea" rows={3} name="description" value={product.description} onChange={handleChange} />
      </Form.Group>

            <Form.Group className="mb-3" >
        <Form.Label>ImageUrl</Form.Label>
        <Form.Control type="text" name="imageUrl" value={product.imageUrl} onChange={handleChange} />
      </Form.Group>

      <Form.Group className="mb-3" >
        <Form.Label>Price</Form.Label>
        <Form.Control type="number" name="price" value={product.price} onChange={handleChange} />
      </Form.Group>

      <Form.Group className="mb-3" >
        <Form.Label>In Stock</Form.Label>
        <Form.Check type="checkbox" name="instock" checked={product.instock} onChange={handleChange} />
      </Form.Group> 

    </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseUpdate}>
            Cancel
          </Button>
          <Button variant="primary" onClick={() => dispatch(updateProduct(_id, product))}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
      </>
  )
}

export default Product
