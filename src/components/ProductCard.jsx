function ProductCard({ product }){
    return(
        <div className='product-card'>

            <img src={product.name} alt={product.title}/>

            <h3>{product.title}</h3>
            <p>Price: R{product.price}</p>
            <p>Category: {product.category}</p>

        </div>
    );
}

export default ProductCard;