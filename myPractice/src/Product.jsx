function ProductCard({obj}){
    return(
        <>
        <div className="card">
            <div className="card-header">
                <img src={obj.image} alt="" className="card-img-top" height={200} />
            </div>
            <div className="card-body">
                <h2>{obj.tittle}</h2>
                <p>{obj.description}</p>
                <p>price : <span className="badge bg-danger"> {obj.price}</span></p>
            </div>
        </div>
        </>
    )
}
export default ProductCard;