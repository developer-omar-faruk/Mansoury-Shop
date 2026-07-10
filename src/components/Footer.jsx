import React from 'react'

function Footer() {
  return (
    <div className=''>
      <div className='grid gap-7 grid-cols-1 md:grid-cols-2 text-black/60 lg:grid-cols-4 px-4 md:px-20 my-7'>
        <div className='flex flex-col gap-4'>
            <h3 className='text-lg text-black/80 font-bold'>Stay Connected</h3>
            <div>
                <p>Address: Faridgonj, Chandpur</p>
                <p>Phone: +880 1624 471890</p>
            </div>
            <div>
                <p className='font-semibold text-black/80'>Follow us on social media</p>
                <div></div>
            </div>
        </div>

        <div className='flex flex-col gap-4'>
            <h3 className='text-lg text-black/80 font-bold'>Mansoury</h3>
            <div className='flex flex-col gap-2'>
                <a className='hover:text-black/80' href="">About Us</a>
                <a className='hover:text-black/80'  href="">Careers</a>
                <a className='hover:text-black/80'  href="">Collaboration</a>
                <a className='hover:text-black/80'  href="">Dashboard</a>
                <a className='hover:text-black/80'  href="">policies</a>
            </div>
        </div>

        <div className='flex flex-col gap-4'>
            <h3 className='text-lg text-black/80 font-bold'>Customer Services</h3>
            <div className='flex flex-col gap-2'>
                <a className='hover:text-black/80' href="">Rules and Regulations</a>
                <a className='hover:text-black/80'  href="">Terms of Use</a>
                <a className='hover:text-black/80'  href="">Return Procedures</a>
                <a className='hover:text-black/80'  href="">Privacy Policy</a>
                <a className='hover:text-black/80'  href="">Forums</a>
            </div>
        </div>

        <div className='flex flex-col text-black/80 gap-4'>
            <h3 className='text-lg font-bold'>Quick Access</h3>
            <div className='flex flex-col gap-2'>
                <a className='hover:text-black/80' href="">Contact Us</a>
                <a className='hover:text-black/80'  href="">Blog</a>
                <a className='hover:text-black/80'  href="">Returns and refunds</a>
                <a className='hover:text-black/80'  href="">Track order</a>
                <a className='hover:text-black/80'  href="">FAQ</a>
            </div>
        </div>

      </div>
      <div className='bg-[#438DB8] px-4 md:px-20 py-3 text-white'>
        <p className='text-center'>© All Rights Reserved for Mansoury - 2023</p>
      </div>
    </div>
  )
}

export default Footer
