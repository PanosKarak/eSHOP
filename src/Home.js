import React, { useState } from 'react';
import './Home.css';
import Product from './Product';
import image1 from './images/image1.jpg';
import { useProducts } from './ProductsProvider'; 

function Home() {
  const products = useProducts(); 
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 10;

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);

  const totalPages = Math.ceil(products.length / productsPerPage);

  return (
    <div className="home">
      <div className="home__container">
        <img src={image1} alt="" className='home__image'/>
      </div>
      <div className="home__row">
        {currentProducts.map(product => (
          <Product
            key={product.id}
            title={product.title}
            price={`€${product.price}`}
            rating={'⭐'.repeat(Math.round(product.rating?.rate || 0))}
            img={product.image}
          />
        ))}
      </div>
      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            onClick={() => setCurrentPage(i + 1)}
            className={currentPage === i + 1 ? 'active' : ''}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Home;
