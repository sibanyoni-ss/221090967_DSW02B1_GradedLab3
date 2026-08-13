import { useState, useEffect } from 'react'
// import ProductCard from './components/ProductCard'
import ProductList from './components/ProductList'
import SearchBar from './components/SearchBar'
import './App.css'

function App() {
  const [products, setProducts] = useState([]);

  const [productFilter, setProductFilter] = useState([]);
  
  const [error, setError] = useState(false);

  const [loading, setLoading] = useState(true);

  const [searchQry, setSearchQry] = useState('');

  useEffect(() => {

    fetch('https://fakestoreapi.com/products')

    .then((response) => {

      if(!response.ok) {
        throw new Error('Invalid fetch');
      }

      return response.json();
    })

    .then((data) => {
      // console.log(data);
      
      setProducts(data);

      setProductFilter(data);

      setLoading(false);
    })

    .catch((error) => {
      // console.log(error);
      console.error(error);

      setError(true);

      setLoading(false);
    });
  }, []);

  function SearchEvent(){

    //note to self || I would like to assume this is where filtering takes place...
    //requires a revisit

  }


  return(
    <div>
      
        <h2>Product Catalog - Search Filter</h2>

        <SearchBar searchQry={searchQry} onSearch={SearchEvent}/>
        <ProductList products={productFilter}/>
    </div>
  );
}
export default App
