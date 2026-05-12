import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const StyledHeader = styled.header`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const Logo = styled.h1`
  font-size: 1.8rem;
  font-weight: 200;
  letter-spacing: 5px;
  font-family: system-ui;
`;

const Nav = styled.nav`
  display: flex;
  gap: 2rem;
`;

const StyledLink = styled(Link)`
  color: white;
  text-decoration: none;
  font-weight: 500;
  position: relative;

  &:after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 2px;
    background: white;
    transition: width 0.3s;
  }

  &:hover:after {
    width: 100%;
  }
`;

const CartBadge = styled.span`
  background: #ff6b6b;
  color: white;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  margin-left: 0.5rem;
  position: absolute;
  bottom: 18px;
  left: 48px;
`;

const AuthButton = styled.button`
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }
`;

const Header = () => {
  const { cart, user, logout } = useAppContext();

  const handleLogout = () => {
    logout(); // Вызываем функцию выхода из контекста
  };

  return (
    <StyledHeader>
      <Logo>этопростостиль</Logo>
      <Nav>
        <StyledLink to="/">Главная</StyledLink>
        <StyledLink to="/products">Товары</StyledLink>

        {user ? (
          <>
            <StyledLink to="/dashboard">Личный кабинет</StyledLink>
            <AuthButton onClick={handleLogout}>Выйти</AuthButton>
          </>
        ) : (
          <StyledLink to="/login">Войти</StyledLink>
        )}

        <StyledLink to="/cart">
          Корзина
          {cart.length > 0 && <CartBadge>{cart.length}</CartBadge>}
        </StyledLink>
      </Nav>
    </StyledHeader>
  );
};

export default Header;


