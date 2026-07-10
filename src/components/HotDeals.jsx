import { FiChevronLeft, FiChevronRight, FiChevronsLeft } from "react-icons/fi";
import ProductCard from './ProductCard'

const card=[0,1,2,3]

function HotDeals() {
  return (
    <div className='px-4 items-start md:items-center overflow-hidden flex flex-col justify-between md:flex-row py-20 md:gap-0 gap-10 md:p-20'>

      <div className="flex flex-col gap-3  w-[70%] md:w-[40%] lg:w-[16%] shrink-0">
        <h3 className="font-semibold text-black/70 text-lg">Discover Hot Deals for Your Home!</h3>
        <div className="w-15 h-1.5 bg-[#438DB8] rounded-full"></div>
        <p className="text-sm text-black/60">In Mansoury, daily you can find the highest discounts across all categories and products available on the website.</p>
        <button className="flex items-center gap-2 rounded-md justify-between  px-3 py-2 text-white bg-[#438DB8]">Show All Products <span><FiChevronRight /></span> </button>
      </div>

      <button className=" hidden md:block text-4xl px-3 text-black/50"><FiChevronLeft /></button>

      <div className="flex gap-6">
        {
            card.map((d)=>(
                <ProductCard key={d} id={d}/>
            ))
        }
      </div>

    </div>
  )
}

export default HotDeals
