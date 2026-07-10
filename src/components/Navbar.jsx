import { useState } from "react";
import { CgProfile, CgShoppingCart, CgSearch, CgMenu, CgClose } from "react-icons/cg";

const NavLinks=["Home", "Products", "Pages", "About us", "Contact us"]

function Navbar() {
    const [open, setOpen] =useState(false)
  return (
    <div className='bg-white z-20 sticky top-0 flex flex-col gap-5 md:flex-row justify-between border-b border-black/60 items-center px-4 py-6 md:px-20'>
      <div className="flex items-center gap-2 text-[#438DB8]">
        <button onClick={()=> setOpen(!open)} className="lg:hidden text-2xl flex items-center"> {open ? <CgClose /> : <CgMenu /> } </button>
        <a href=""><h1 className=" font-bold text-3xl">Mansoury.</h1></a>
      </div>
      <ul className=" hidden lg:flex items-center gap-8">
        {NavLinks.map((l)=>(
            <a className="text-black/60 hover:text-black/80 font-semibold" key={l} href=""><li>{l}</li></a>
        ))}
      </ul>
      <div className="text-black/60 flex items-center gap-2">
        <button className="hover:text-black/80 cursor-pointer border px-3 py-1 rounded-sm flex items-center gap-1">
            <CgProfile />
            <span>Ragister/ Login</span>
        </button>
        <button className="rounded-sm hover:text-black/80 border px-2 py-2 cursor-pointer"> <CgShoppingCart /> </button>
        <button className="rounded-sm border hover:text-black/80 px-2 py-2 cursor-pointer"> <CgSearch /> </button>
      </div>

      {/* mobile Menu */}

      <div className="w-full md:hidden">
        {
        open &&
        <ul  className="bg-[#438DB8] flex flex-col gap-5 items-center py-5 rounded-sm text-white font-semibold">
            {
            NavLinks.map((l)=>(
            <a className="w-full text-center" onClick={()=> setOpen(!open)} key={l} ><li>{l}</li></a>
            ))
            }
        </ul>
        }
      </div>
      

    </div>
  )
}

export default Navbar
