import styled from 'styled-components';

const Card = styled.div`
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  overflow: hidden;
  background: white;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 15px rgba(0,0,0,0.1);
  }
`;

const Image = styled.img`
  width: 100%;
  height: 200px;
  object-fit: contain;
`;

const Content = styled.div`
  padding: 1rem;
`;

const Name = styled.h3`
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
  color: #2c3e50;
`;

const Price = styled.p`
  font-weight: bold;
  color: #e74c3c;
  font-size: 1.2rem;
  margin-bottom: 1rem;
`;

const AddButton = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0.7rem 1.5rem;
  border-radius: 8px;
  width: 100%;
  font-weight: 500;
  transition: opacity 0.3s;

  &:hover {
    opacity: 0.9;
  }
`;

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <Card>
      <Image src={product.image} alt={product.name} />
      <Content>
        <Name>{product.name}</Name>
        <Price>₽ {product.price}</Price>
        <AddButton onClick={() => onAddToCart(product)}>
          В корзину
        </AddButton>
      </Content>
    </Card>
  );
};

export default ProductCard;


