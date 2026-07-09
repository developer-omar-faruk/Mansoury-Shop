import { FaFacebookF, FaInstagram, FaTwitter, FaPhoneAlt } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";

function TopBanner() {
  return (
    <div className=' flex items-center justify-center md:justify-between px-4 py-3 md:px-20 text-white bg-[#438DB8]'>
      <div className="hidden md:flex items-center gap-2 transition-all">
        <p>Follow US : </p>
        <a href=""><FaFacebookF className="bg-white p-1 rounded-full h-5 w-5 hover:scale-110 text-black/60" /></a>
        <a href=""><FaInstagram className="bg-white p-1 rounded-full h-5 w-5 hover:scale-110 text-black/60" /></a>
        <a href=""><FaTwitter className="bg-white p-1 rounded-full h-5 w-5 hover:scale-110 text-black/60" /></a>
      </div>
      <p className="text-center">Winter is coming! 50% off for new year</p>
      <div className=" hidden lg:flex items-center gap-3">
        <div className="flex items-center gap-2">
            <FaPhoneAlt className="h-4 w-4" />
            <p>+880 1921-425563</p>
        </div>
        <div className="flex items-center gap-2">
            <IoIosMail className="h-6 w-6" />
            <p>mdomarfaruk1045@gmail.com</p>
        </div>
      </div>
    </div>
  )
}

export default TopBanner
