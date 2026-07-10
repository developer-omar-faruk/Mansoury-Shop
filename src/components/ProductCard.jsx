import { FaRegHeart } from "react-icons/fa";
import { CgShoppingCart } from "react-icons/cg";

import product1 from '../img/product1.png'
import product2 from '../img/product2.png'
import product3 from '../img/product3.png'
import product4 from '../img/product4.png'

const img=[product1, product2, product3, product4]

function ProductCard({id}) {
  return (
    <div className=" relative shadow cursor-pointer hover:scale-105 transition-all duration-300 shadow-black/30 rounded-md p-3 shrink-0 border border-black/10 flex flex-col gap-3 w-fit">
      <img className="w-full" src={img[id]} alt="" />
      <div className="flex top-5 left-5 right-5 justify-between absolute">
        <div className=" w-10 h-10 flex items-center justify-center rounded-full text-sm text-white bg-red-500"><p>50%</p></div>
        <button  className=" w-10 h-10 flex items-center justify-center text-xl rounded-full bg-white text-black/60"><FaRegHeart /></button>
      </div>
      <h3 className="text-black/60">Bosch 300 Series SHEM63W55N</h3>
      <div className="flex justify-between">
        <p className="text-black/80">998$ <s className="text-black/50 text-sm">1200$</s> </p>
        <button className="h-8 w-8 text-lg flex items-center justify-center text-white rounded-md bg-[#438DB8]"><CgShoppingCart /></button>
      </div>
    </div>
  )
}

export default ProductCard
