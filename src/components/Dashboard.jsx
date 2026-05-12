import React from 'react';
import { useAppContext } from '../context/AppContext.jsx';
import {
  DashboardContainer,
  DashboardHeader,
  UserInfo,
  StatsGrid,
  StatCard,
  DashboardContent,
  LogoutButton
} from '../styles/Dashboard.styles.jsx'; // Путь зависит от расположения файла

const Dashboard = () => {
  const { user, logout } = useAppContext();

  const userData = {
    name: user?.name || 'Пользователь',
    email: user?.email || 'Не указан',
    registrationDate: '2023-01-15',
    lastLogin: new Date().toLocaleString()
  };

  return (
    <DashboardContainer>
      <DashboardHeader>
        <h1>Личный кабинет</h1>
        <LogoutButton onClick={logout}>Выйти</LogoutButton>
      </DashboardHeader>

      <UserInfo>
        <h2>Добро пожаловать, {userData.name}!</h2>
        <p><strong>Email:</strong> {userData.email}</p>
        <p><strong>Дата регистрации:</strong> {userData.registrationDate}</p>
        <p><strong>Последний вход:</strong> {userData.lastLogin}</p>
      </UserInfo>

      <StatsGrid>
        <StatCard>
          <h4>Активных задач</h4>
          <p>5</p>
        </StatCard>
        <StatCard>
          <h4>Уведомлений</h4>
          <p>3</p>
        </StatCard>
        <StatCard>
          <h4>Баланс</h4>
          <p>1 500 ₽</p>
        </StatCard>
      </StatsGrid>

      <DashboardContent>
        <h3>Ваши данные</h3>
        <p>Здесь будет отображаться ваша персональная информация и настройки.</p>
      </DashboardContent>
    </DashboardContainer>
  );
};

export default Dashboard;


