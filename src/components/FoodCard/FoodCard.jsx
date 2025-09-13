

export default function FoodCard({item}) {
    const { name, image,price,recipe} = item;
  return (
    <div>
       <div className="card bg-base-100 w-96 shadow-sm">
        <figure>
            <img
            src={image}
            alt="Shoes" />
        </figure>
        <p className="absolute right-0 mr-4 mt-4 p-4 bg-stone-900 text-white">
            ${price}
        </p>
        <div className="card-body">
            <h2 className="card-title">{name}</h2>
            <p>{recipe}</p>
            <div className="card-actions justify-end">
            <button className="btn btn-primary">add to cart</button>
            </div>
        </div>
        </div> 
    </div>
  )
}
