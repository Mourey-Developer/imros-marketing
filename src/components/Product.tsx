import product from "../assets/product.png";

const Product = () => {
  return (
    <section className="py-24 bg-background-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-display font-bold text-text-heading mb-4">
            Built for the Agencies
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            See how iMROS fits seamlessly into your daily operations.
          </p>
        </div>
        <div className="relative max-w-5xl mx-auto">
          <div className="bg-gray-900 rounded-xl shadow-soft overflow-hidden ring-1 ring-gray-900/5">
            <div className="flex items-center px-4 py-3 bg-gray-800/50 backdrop-blur border-b border-gray-700">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="flex-1 text-center text-xs font-mono text-gray-400">
                sample.imros.ph
              </div>
            </div>
            <div className="aspect-video bg-gray-800 relative group cursor-pointer">
              <img
                alt="Detailed marketing analytics dashboard dark mode"
                className="w-full h-full opacity-90 object-cover transition-opacity duration-300"
                data-alt="Detailed marketing analytics dashboard dark mode"
                src={product}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Product;
