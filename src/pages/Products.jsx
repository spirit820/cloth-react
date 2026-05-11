import styled from 'styled-components';
import ProductCard from '../components/ProductCard';
import { useAppContext } from '../context/AppContext';
import hoodi from '../images/hoodi.PNG';
import hoodi2 from '../images/hoodi2.JPG';
import hoodi3 from '../images/hoodi3.JPG';

const ProductsContainer = styled.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 2rem;
  color: #2c3e50;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 2rem;
  padding: 3rem 2rem 10rem 2rem;
`;

// Заглушка для товаров
const mockProducts = [
  {
    id: 1,
    name: "Премиум Худи оверсайз",
    price: 9999,
    image: hoodi
  },
  {
    id: 2,
    name: "Футболка оверсайз",
    price: 8999,
    image: hoodi2
  },
  {
    id: 3,
    name: "Премиум Худи оверсайз",
    price: 10999,
    image: hoodi3
  },
  {
    id: 4,
    name: "Премиум Худи оверсайз",
    price: 10999,
    image: hoodi3
  },
  {
    id: 5,
    name: "Премиум Худи оверсайз",
    price: 10999,
    image: hoodi3
  },
  {
    id: 6,
    name: "Премиум Худи оверсайз",
    price: 10999,
    image: hoodi3
  },
  {
    id: 7,
    name: "Премиум Худи оверсайз",
    price: 10999,
    image: hoodi3
  }
];

const Products = () => {
  const { addToCart } = useAppContext();
  
  return (
    <ProductsContainer>
      <Title>Каталог товаров</Title>
      <Grid>
        {mockProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={addToCart}
          />
        ))}
      </Grid>
    </ProductsContainer>
  );
};

export default Products;

