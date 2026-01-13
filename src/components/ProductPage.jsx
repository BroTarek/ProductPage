import React, { useState } from 'react'

const ProductPage = () => {
    const [images, setImages] = useState({
        img1: "https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,b_rgb:f5f5f5/3396ee3c-08cc-4ada-baa9-655af12e3120/scarpa-da-running-su-strada-invincible-3-xk5gLh.png",
        img2: "https://static.nike.com/a/images/f_auto,b_rgb:f5f5f5,w_440/e44d151a-e27a-4f7b-8650-68bc2e8cd37e/scarpa-da-running-su-strada-invincible-3-xk5gLh.png",
        img3: "https://static.nike.com/a/images/f_auto,b_rgb:f5f5f5,w_440/44fc74b6-0553-4eef-a0cc-db4f815c9450/scarpa-da-running-su-strada-invincible-3-xk5gLh.png",
        img4: "https://static.nike.com/a/images/f_auto,b_rgb:f5f5f5,w_440/d3eb254d-0901-4158-956a-4610180545e5/scarpa-da-running-su-strada-invincible-3-xk5gLh.png"
    })

    const [activeImg, setActiveImage] = useState(images.img1)
    const [amount, setAmount] = useState(1)
    const imageRef = React.useRef(null)

 const handleImageHover = (e) => {
  if (!imageRef.current) return

  const rect = e.currentTarget.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top

  imageRef.current.style.transformOrigin = `${x}px ${y}px`
  imageRef.current.style.transform = 'scale(2)'
}

const handleMouseLeave = () => {
  if (!imageRef.current) return

  imageRef.current.style.transformOrigin = 'center center'
  imageRef.current.style.transform = 'scale(1)'
}


    const handleAmountChange = (change) => {
        setAmount(prev => {
            const newAmount = prev + change
            return newAmount < 1 ? 1 : newAmount
        })
    }

    return (
        <div className='flex flex-col justify-between lg:flex-row gap-16 lg:items-center p-8'>
            <div className='flex flex-col gap-6 lg:w-2/4'>
                <div className='relative overflow-hidden rounded-xl' 
                        onMouseMove={handleImageHover}
                        onMouseLeave={handleMouseLeave}>
                    <img 
                        ref={imageRef}
                        src={activeImg} 
                        alt="Nike Invincible 3 main view"
                        className='w-full h-full aspect-square object-cover transition-transform duration-300 ease-out cursor-zoom-in'
                    />
                </div>
                <div className='flex flex-row justify-between h-24'>
                    <img 
                        src={images.img1} 
                        alt="Nike Invincible 3 view 1" 
                        className={`w-24 h-24 rounded-md cursor-pointer object-cover ${activeImg === images.img1 ? 'ring-2 ring-violet-600' : ''}`}
                        onClick={() => setActiveImage(images.img1)}
                    />
                    <img 
                        src={images.img2} 
                        alt="Nike Invincible 3 view 2" 
                        className={`w-24 h-24 rounded-md cursor-pointer object-cover ${activeImg === images.img2 ? 'ring-2 ring-violet-600' : ''}`}
                        onClick={() => setActiveImage(images.img2)}
                    />
                    <img 
                        src={images.img3} 
                        alt="Nike Invincible 3 view 3" 
                        className={`w-24 h-24 rounded-md cursor-pointer object-cover ${activeImg === images.img3 ? 'ring-2 ring-violet-600' : ''}`}
                        onClick={() => setActiveImage(images.img3)}
                    />
                    <img 
                        src={images.img4} 
                        alt="Nike Invincible 3 view 4" 
                        className={`w-24 h-24 rounded-md cursor-pointer object-cover ${activeImg === images.img4 ? 'ring-2 ring-violet-600' : ''}`}
                        onClick={() => setActiveImage(images.img4)}
                    />
                </div>
            </div>
            
            {/* Product Info */}
            <div className='flex flex-col gap-6 lg:w-2/4'>
                <div>
                    <span className='text-violet-600 font-semibold'>Special Sneaker</span>
                    <h1 className='text-3xl font-bold mt-2'>Nike Invincible 3</h1>
                </div>
                <p className='text-gray-700 leading-relaxed'>
                    Con un'ammortizzazione incredibile per sostenerti in tutti i tuoi chilometri, Invincible 3 offre un livello di comfort elevatissimo sotto il piede per aiutarti a dare il massimo oggi, domani e oltre. Questo modello incredibilmente elastico e sostenitivo, è pensato per dare il massimo lungo il tuo percorso preferito e fare ritorno a casa carico di energia, in attesa della prossima corsa.
                </p>
                <h6 className='text-2xl font-semibold'>$ 199.00</h6>
                
                <div className='flex flex-col sm:flex-row items-start sm:items-center gap-6'>
                    <div className='flex flex-row items-center'>
                        <button 
                            className='bg-gray-200 hover:bg-gray-300 py-2 px-5 rounded-lg text-violet-800 text-3xl transition-colors'
                            onClick={() => handleAmountChange(-1)}
                        >
                            -
                        </button>
                        <span className='py-4 px-6 rounded-lg text-center w-16'>{amount}</span>
                        <button 
                            className='bg-gray-200 hover:bg-gray-300 py-2 px-4 rounded-lg text-violet-800 text-3xl transition-colors'
                            onClick={() => handleAmountChange(1)}
                        >
                            +
                        </button>
                    </div>
                    <button className='bg-violet-800 hover:bg-violet-900 text-white font-semibold py-3 px-8 rounded-xl transition-colors w-full sm:w-auto'>
                        Add to Cart
                    </button>
                </div>
                
                <div className='mt-4'>
                    <h3 className='font-semibold text-gray-800 mb-2'>Features:</h3>
                    <ul className='list-disc pl-5 text-gray-700 space-y-1'>
                        <li>ZoomX foam for responsive cushioning</li>
                        <li>Engineered mesh upper for breathability</li>
                        <li>Wide platform for stability</li>
                        <li>Durable rubber outsole</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default ProductPage