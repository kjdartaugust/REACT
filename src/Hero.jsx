import { Link } from "react-router-dom";



function Hero({
   title,
  description,
  buttonText,
  onShopClick,
   disabled
}) {

  function handleClick() {
    console.log("Shop button clicked");
  }

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">

          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {title}
            </h1>

            <p className="text-gray-600 max-w-xl mb-6">
              {description}
            </p>

            <button
              onClick={onShopClick} disabled={disabled} 
               className={`px-6 py-3 rounded-md text-white ${
        disabled ? "bg-gray-400" : "bg-black"
      }`}
            >
              {buttonText}
            </button>
          </div>

          <div className="h-64 md:h-96 bg-gray-200 rounded-lg flex items-center justify-center">
            Image Here
          </div>

        </div>
      </div>
    
    </section>
  );
}

export default Hero;
