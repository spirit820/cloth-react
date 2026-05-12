import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import {
  LoginContainer,
  LoginForm,
  LoginTitle,
  FormGroup,
  FormLabel,
  FormInput,
  ErrorMessage,
  LoginButton,
  ForgotPassword
} from '../styles/Login.styles.jsx';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const { login } = useAppContext();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email === 'user@example.com' && password === 'password') {
      login({
        name: 'Иван Иванов',
        email: email,
        id: 1
      });
      navigate('/dashboard');
    } else {
      setError('Неверный email или пароль');
    }
  };

  return (
    <LoginContainer>
      <LoginForm onSubmit={handleSubmit}>
        <LoginTitle>Вход в систему</LoginTitle>

        <FormGroup>
          <FormLabel htmlFor="email">Email:</FormLabel>
          <FormInput
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </FormGroup>

        <FormGroup>
          <FormLabel htmlFor="password">Пароль:</FormLabel>
          <FormInput
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </FormGroup>

        {error && <ErrorMessage>{error}</ErrorMessage>}

        <LoginButton type="submit">Войти</LoginButton>

        <ForgotPassword href="#">Забыли пароль?</ForgotPassword>
      </LoginForm>
    </LoginContainer>
  );
};

export default Login;
