import smartSearch from "../assets/smart_search.png";

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="max-w-2xl text-left">
            <h1 className="text-5xl lg:text-6xl font-display font-bold text-text-heading leading-[1.1] mb-6">
              One Platform. Total Operational Control
            </h1>
            <p className="text-lg text-gray-500 mb-8 leading-relaxed max-w-lg">
              iMROS centralizes your workflows, applicants, finance, compliance,
              and reporting — all in one intelligent system.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                className="inline-flex justify-center items-center px-8 py-3.5 border border-transparent text-base font-medium rounded-lg text-white bg-primary hover:bg-primary-dark shadow-lg shadow-primary/25 transition-all"
                href="#demo"
                onClick={e => {
                  e.preventDefault();
                  document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Request a Demo
              </a>
            </div>
          </div>
          <div>
            <span className="items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wide mb-6 ml-auto block w-fit">
              v3.0 Now Available
            </span>
            <div className="relative group">
              <div className="absolute -inset-1 bg-linear-to-r from-primary to-accent rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative bg-surface-light rounded-xl shadow-2xl border border-gray-100 overflow-hidden">
                <div className="bg-gray-50 border-b border-gray-100 px-4 py-3 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  <div className="ml-4 flex-1 bg-white h-6 rounded-md shadow-sm opacity-50"></div>
                </div>
                <div className="relative aspect-16/10 overflow-hidden bg-gray-50">
                  <img
                    alt="Smart Search"
                    className="w-full h-full object-cover object-top hover:scale-[1.25] transition-transform duration-700 ease-out"
                    src={smartSearch}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
