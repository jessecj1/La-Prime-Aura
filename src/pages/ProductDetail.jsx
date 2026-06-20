import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MessageCircle } from 'lucide-react';

export default function ProductDetail() {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product;

  // If someone lands here directly without clicking a product
  if (!product) {
    navigate('/shop');
    return null;
  }

  // Generate WhatsApp link
  const phoneNumber = "+2348165113931"; // REPLACE WITH YOUR PHONE NUMBER
  const message = `Hello, I am interested in purchasing: ${product.name} (Price: ${product.price}). Could you provide more details?`;
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="min-h-screen bg-[#FFFFFF] pt-32 pb-24 px-6 md:px-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 font-['Inter'] text-xs uppercase tracking-widest text-[#0A0A0A]/60 hover:text-[#D4AF37] mb-12"
      >
        <ArrowLeft size={16} /> Back to Collection
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Product Image */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-[#F9F9F9] aspect-square w-full"
        >
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </motion.div>

        {/* Product Info */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div>
            <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl text-[#0A0A0A] mb-4">{product.name}</h1>
            <p className="font-['Inter'] text-xl text-[#D4AF37]">${product.price}</p>
          </div>

          <p className="font-['Inter'] text-[#0A0A0A]/70 leading-relaxed">
            This piece from our signature collection represents the pinnacle of our craftsmanship. 
            Meticulously sourced materials and timeless design ensure that this accessory 
            remains a staple in your wardrobe for years to come.
          </p>

          <a 
            href={whatsappUrl}
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full bg-[#0A0A0A] text-[#FFFFFF] py-4 font-['Inter'] text-xs uppercase tracking-widest hover:bg-[#D4AF37] transition-all duration-500"
          >
            <MessageCircle size={18} /> Purchase via WhatsApp
          </a>
        </motion.div>
      </div>
    </div>
  );
}