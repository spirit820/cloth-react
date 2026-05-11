import styled from 'styled-components';
import { useAppContext } from '../context/AppContext';
import { Link } from 'react-router-dom';

const CartContainer = styled.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 2rem;
  color: #2c3e50;
`;

const ItemsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const Item = styled.div`
  display: grid;
  grid-template-columns: 100px 1fr auto;
  gap: 1rem;
  align-items: center;
  padding: 1rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
`;

const ItemImage = styled.img`
  width: 100%;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
`;

const ItemDetails = styled.div`
  display: flex;
  flex-direction: column;
`;

const ItemName = styled.h3`
  margin-bottom: 0.5rem;
  color: #2c3e50;
`;

const ItemPrice = styled.p`
  color: #666;
  font-size: 0.9rem;
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const QuantityButton = styled.button`
  background: #f0f0f0;
  border: none;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover {
    background: #e0e0e0;
  }
`;

const TotalSection = styled.div`
  text-align: right;
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 8px;
  margin-top: 2rem;
  padding: 3rem 2rem 10rem 2rem;
`;

const TotalPrice = styled.h3`
  font-size: 1.5rem;
  color: #2c3e50;
  margin-bottom: 1rem;
`;

const CheckoutButton = styled.button`
  background: linear-gradient(135deg, #27ae60 0%, #2ecc71 100%);
  color: white;
  padding: 0.8rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  transition: opacity 0.3s;

  &:hover {
    opacity: 0.9;
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useAppContext();

  if (cart.length === 0) {
    return (
      <CartContainer>
        <Title>Корзина пуста</Title>
        <p style={{ textAlign: 'center' }}>Добавьте товары в корзину</p>
      </CartContainer>
    );
  }

  return (
    <CartContainer>
      <Title>Ваша корзина</Title>
      <ItemsList>
        {cart.map(item => (
          <Item key={item.id}>
            <ItemImage src={item.image} alt={item.name} />
            <ItemDetails>
              <ItemName>{item.name}</ItemName>
              <ItemPrice>₽ {item.price} × {item.quantity}</ItemPrice>
            </ItemDetails>
            <QuantityControls>
              <QuantityButton onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</QuantityButton>
              <span>{item.quantity}</span>
              <QuantityButton onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</QuantityButton>
              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#e74c3c',
                  cursor: 'pointer',
                  marginLeft: '1rem'
                }}
              >
                Удалить
              </button>
            </QuantityControls>
          </Item>
        ))}
      </ItemsList>

      <TotalSection>
        <TotalPrice>Итого: ₽ {getTotalPrice()}</TotalPrice>
        <Link to="/checkout">
            <CheckoutButton type="button">
                Перейти к оформлению заказа
            </CheckoutButton>
        </Link>
      </TotalSection>
    </CartContainer>
  );
};

export default Cart;

