import React, { useState } from 'react'; 
import './Header.css';
import { useStateValue } from "./StateProvider";
import { useProducts } from './ProductsProvider'; 
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import StorefrontIcon from '@mui/icons-material/Storefront';
import SearchIcon from '@mui/icons-material/Search';
import { Link } from 'react-router-dom';

function Header() {
  const [{ basket }, dispatch] = useStateValue();
  const products = useProducts(); 
  const [query, setQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  
  const filteredProducts = products.filter(p =>
    p.title.toLowerCase().includes(query.toLowerCase())
  );

  const handleSearch = (e) => {
    e.preventDefault();
    setShowDropdown(true); 
  }

  const handleInputChange = (e) => {
    setQuery(e.target.value);
    setShowDropdown(e.target.value.length > 0);
  }

  const handleAddToBasket = (product) => {
    dispatch({
      type: 'ADD_TO_BASKET',
      item: {
        title: product.title,
        price: `€${product.price}`,
        rating: '⭐'.repeat(Math.round(product.rating?.rate || 0)),
        img: product.image,
      },
    });
    setQuery('');
    setShowDropdown(false);
  }

  return (
    <div className="header">
      <Link to='/' style={{textDecoration: 'none'}}>
        <div className="header_logo">
          <StorefrontIcon fontSize='large' className='header__logoImage'/>
          <h2 className="header__logoTitle">eShop</h2>
        </div>
      </Link>
      
      <div className="header__search">
        <input 
          type="text" 
          className='header__searchInput' 
          placeholder='Search for a product...' 
          value={query} 
          onChange={handleInputChange} 
          onFocus={() => setShowDropdown(query.length > 0)}
          onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
        />
        <SearchIcon 
          className='header__searchIcon' 
          onClick={handleSearch} 
          style={{ cursor: 'pointer' }}
        />

        {showDropdown && filteredProducts.length > 0 && (
          <div className="searchDropdown">
            {filteredProducts.map(product => (
              <div key={product.id} className="searchDropdownItem">
                <img src={product.image} alt={product.title} className="dropdownImage" />
                <div className="dropdownInfo">
                  <p className="dropdownTitle">{product.title}</p>
                  <p className="dropdownPrice">€{product.price}</p>
                  <p className="dropdownRating">{'⭐'.repeat(Math.round(product.rating?.rate || 0))}</p>
                  <button onClick={() => handleAddToBasket(product)}>Add to Basket</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="header__nav">
        <Link to='/login' style={{textDecoration: 'none'}}>
          <div className="nav__item">
            <span className="nav__itemLineOne">Hello Guest</span>
            <span className="nav__itemLineTwo">Sign In</span>
          </div>
        </Link>

        <div className="nav__item">
          <span className="nav__itemLineOne">Your</span>
          <span className="nav__itemLineTwo">Shop</span>
        </div>

        <Link to='/checkout' style={{textDecoration: 'none'}}>
          <div className="nav__item">
            <ShoppingBasketIcon fontSize='large' className='itemBasket'/>
            <span className="nav__itemLineTwo nav__basketCount">
              {basket?.length || 0}
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default Header;
