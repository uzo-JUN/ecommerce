export default function HeroBanner() {
  return (
    <div className="bg-gradient-to-r from-green-50 to-emerald-100 rounded-2xl overflow-hidden mx-4 my-4 lg:mx-0">
      <div className="max-w-7xl mx-auto px-6 py-8 lg:py-12 flex items-center justify-between">
        <div className="max-w-sm">
          <p className="text-primary font-medium text-sm mb-2 tracking-wide uppercase">Limited Time Offer</p>
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">
            Grab Upto <span className="text-primary">50% Off</span> On Selected Headphone
          </h1>
          <button disabled className="bg-primary text-white font-semibold px-6 py-3 rounded-xl text-sm opacity-50 cursor-not-allowed">
            Buy Now
          </button>
        </div>
        <div className="hidden md:flex items-center justify-center flex-shrink-0">
          <div className="relative w-56 h-48 lg:w-72 lg:h-60">
            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&auto=format"
              alt="Featured Headphone"
              className="w-full h-full object-contain drop-shadow-2xl"
            />
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-40 h-6 bg-black/10 blur-xl rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
