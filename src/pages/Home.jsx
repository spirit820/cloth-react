import styled from 'styled-components';
import Carousel from '../components/Carousel.jsx';

const Hero = styled.section`
  background: linear-gradient(109deg, #667eea 0%, #493a7f 100%);
  color: white;
  padding: 4rem 2rem;
  text-align: center;
  margin-bottom: 3rem;
`;

const Features = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  padding: 3rem 2rem 10rem 2rem;
`;

const FeatureCard = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;

  &:hover {
    transform: translateY(-5px);
  }
`;

const Home = () => {
  const images = [
    'https://img.freepik.com/free-photo/colorful-sky-after-sunset_661209-461.jpg',
    'https://i.pinimg.com/originals/7d/be/d9/7dbed90655c6d7de0f4d01eb01b9cbe1.jpg?nii=t',
    'https://img.freepik.com/free-photo/field-wildflowers-bloom-with-rolling-hills-blue-sky-background_9975-32989.jpg',
  ];

  return (
    <div>
      <Hero>
        <Carousel images={images} autoPlay={true} interval={3000} />
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>э т о p r o с т и л ь</h1>
        <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          Одежда премиум качества, по демократичным ценам. Бесплатная доставка по СПб от 2990 руб.
        </p>
      </Hero>

      <div style={{ padding: '0 2rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Почему нас выбирают?</h2>
        <Features>
          <FeatureCard>
            <h3>Быстрая доставка</h3>
            <p>Доставим за 24 часа в любой город</p>
          </FeatureCard>
          <FeatureCard>
            <h3>Гарантия качества</h3>
            <p>100% гарантия возврата денег</p>
          </FeatureCard>
          <FeatureCard>
            <h3>Поддержка 24/7</h3>
            <p>Всегда готовы помочь</p>
          </FeatureCard>
        </Features>
      </div>
    </div>
  );
};

export default Home;
