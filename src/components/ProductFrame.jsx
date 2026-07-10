import frame1 from '../img/frame1.png'
import frame2 from '../img/frame2.png'
import frame3 from '../img/frame3.png'
import frame4 from '../img/frame4.png'
import frame5 from '../img/frame5.png'

function ProductFrame() {
  return (
    <div className='px-4 md:px-20 flex flex-col gap-5 '>

      <div className='flex flex-col gap-5 md:flex-row items-center justify-between'>
        <div
        style={{backgroundImage: `url(${frame1})`}}
        className='md:w-1/3 w-full h-[345px] bg-no-repeat bg-cover rounded-lg flex items-center justify-end '
        >
            <div className='w-[40%] p-4 rounded-s-md text-white bg-black/20'>
                <p>30% OFF</p>
                <h3>Quick and Hot</h3>
            </div>
        </div>
        <div
        style={{backgroundImage: `url(${frame2})`}}
        className='md:w-1/3 w-full h-[345px] bg-no-repeat bg-cover rounded-lg flex items-center justify-end'
        >
            <div className='w-[40%] p-4 rounded-s-md text-white bg-black/20'>
                <p>30% OFF</p>
                <h3>Kitchenware from Top Brands</h3>
            </div>
        </div>
        <div
        style={{backgroundImage: `url(${frame3})`}}
        className='md:w-1/3 w-full h-[345px] bg-no-repeat bg-cover rounded-lg flex items-center justify-end'
        >
            <div className='w-[40%] p-4 rounded-s-md text-white bg-black/20'>
                <p>25% OFF</p>
                <h3>Travel with Quality</h3>
            </div>
        </div>
      </div>

      <div className='flex flex-col gap-5 md:flex-row items-center justify-between'>
        <div
        style={{backgroundImage: `url(${frame4})`}}
        className='w-full md:w-1/2 h-[345px] bg-no-repeat bg-cover rounded-lg flex items-center justify-end'
        >
            <div className='w-[40%] p-4 rounded-s-md text-white bg-black/20'>
                <p>30% OFF</p>
                <h3>Cool and High-Quality Refrigerators and Freezers</h3>
            </div>
        </div>
        <div
        style={{backgroundImage: `url(${frame5})`}}
        className='w-full md:w-1/2 h-[345px] bg-no-repeat bg-cover rounded-lg flex items-center justify-end'
        >
            <div className='w-[40%] p-4 rounded-s-md text-white bg-black/20'>
                <p>30% OFF</p>
                <h3>Clean and Gleaming Clothes</h3>
            </div>
        </div>
      </div>

    </div>
  )
}

export default ProductFrame
