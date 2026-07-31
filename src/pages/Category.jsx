import { useContext, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { MyContext } from '../components/store'
import { ProductCard } from './Home'

function Category() {
  const { categoryName } = useParams()
  const store = useContext(MyContext)
  const { products, loading, fetchData,addCart } = store

  const param = useParams()

  useEffect(() => {
    fetchData()
  }, [])

  // Format category name from URL (e.g., "men-clothing" -> "men's clothing")
  const formatCategoryName = (name) => {
    return name.replace('-', "'").toLowerCase()
  }

  const formattedCategory = formatCategoryName(categoryName)

  return (
    <div className="p-5">
      <h2 className="text-3xl font-bold mb-6 capitalize">{categoryName.replace('-', ' ')}</h2>
      <div className="grid grid-cols-5 gap-3 max-[1200px]:grid-cols-3">
        {loading ? (
          <div className="col-span-5 text-center">Loading...</div>
        ) : (
            products.map((product) => {
              if (product.category === formattedCategory) {
                return <ProductCard product={product} key={product.id} addCart={addCart} />
              }
              return null
            })
        )}
      </div>
    </div>
  )
}

export default Category
