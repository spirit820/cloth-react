import styled from 'styled-components';
import { useAppContext } from '../context/AppContext';
import { Link } from 'react-router-dom';

const CheckoutContainer = styled.div`
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 2rem;
  color: #2c3e50;
`;

const Form = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const InputGroup = styled.div`
  margin-bottom: 1rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #333;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const OrderSummary = styled.div`
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
  margin-top: 2rem;
`;

const SummaryItem = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
`;

const SummaryTotal = styled(SummaryItem)`
  font-weight: bold;
  font-size: 1.2rem;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #ddd;
`;

const SubmitButton = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  transition: opacity 0.3s;
  width: 100%;
  margin-bottom: 100px;

  &:hover {
    opacity: 0.9;
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

const BackLink = styled(Link)`
  display: inline-block;
  margin-bottom: 1rem;
  color: #667eea;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const Checkout = () => {
  const { cart, getTotalPrice } = useAppContext();

  if (cart.length === 0) {
    return (
      <CheckoutContainer>
        <Title>Корзина пуста</Title>
        <p>Добавьте товары перед оформлением заказа.</p>
        <Link to="/products">Перейти к товарам</Link>
      </CheckoutContainer>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Заказ успешно оформлен! Скоро с вами свяжется менеджер.');
    // Здесь можно добавить отправку данных на бэкенд
  };

  return (
    <CheckoutContainer>
      <BackLink to="/cart">← Вернуться в корзину</BackLink>
      <Title>Оформление заказа</Title>
      
      <Form onSubmit={handleSubmit}>
        <div>
          <InputGroup>
            <Label htmlFor="name">ФИО</Label>
            <Input type="text" id="name" required />
          </InputGroup>
          
          <InputGroup>
            <Label htmlFor="phone">Телефон</Label>
            <Input type="tel" id="phone" required />
          </InputGroup>
          
          <InputGroup>
            <Label htmlFor="email">Email</Label>
            <Input type="email" id="email" required />
          </InputGroup>
        </div>

        <div>
          <InputGroup>
            <Label htmlFor="address">Адрес доставки</Label>
            <Input as="textarea" id="address" rows="3" required />
          </InputGroup>
          
          <InputGroup>
            <Label htmlFor="comment">Комментарии к заказу</Label>
            <Input as="textarea" id="comment" rows="3" />
          </InputGroup>
        </div>
      </Form>

      <OrderSummary>
        <h3>Сводка заказа</h3>
        {cart.map(item => (
          <SummaryItem key={item.id}>
            <span>{item.name} × {item.quantity}</span>
            <span>₽ {item.price * item.quantity}</span>
          </SummaryItem>
        ))}
        <SummaryTotal>
          <span>Итого:</span>
          <span>₽ {getTotalPrice()}</span>
        </SummaryTotal>
      </OrderSummary>

      <SubmitButton type="submit">Подтвердить заказ</SubmitButton>
    </CheckoutContainer>
  );
};

export default Checkout;
