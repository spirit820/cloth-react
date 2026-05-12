import styled from 'styled-components';


export const DashboardContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  min-height: calc(100vh - 120px);
`;

export const DashboardHeader = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #e1e5e9;
`;

export const UserInfo = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  margin-bottom: 2rem;

  h2 {
    color: #2d3748;
    margin-bottom: 0.5rem;
    font-size: 1.5rem;
  }


  p {
    color: #718096;
    margin: 0.5rem 0;
    font-size: 1rem;
  }
`;

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

export const StatCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 25px rgba(0, 0, 0, 0.1);
  }

  h4 {
    color: #4a5568;
    margin-bottom: 0.5rem;
    font-size: 1.1rem;
  }

  p {
    color: #2b6cb0;
    font-size: 1.8rem;
    font-weight: 600;
    margin: 0;
  }
`;

export const DashboardContent = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);

  h3 {
    color: #2d3748;
    margin-bottom: 1rem;
    font-size: 1.3rem;
  }

  p {
    color: #718096;
    line-height: 1.6;
  }
`;

export const LogoutButton = styled.button`
  background: #e53e3e;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.3s ease;

  &:hover {
    background: #c53030;
  }
`;
