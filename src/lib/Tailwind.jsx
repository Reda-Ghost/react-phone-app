import laptop from "/assets/images/laptop.png";

export default function App() {
  return <Card />;
}

const product = {
  name: " Sony WH-1000XM5",
  description: "Premium Wireless Noise Cancelling Headphones",
  price: 299,
  oldPrice: 399,
  rating: "4.8",
};

export function Card() {
  function calculateObj() {
    const obj = { width: 10, height: 15 };
    // Why is this NaN? Spelling is hard!
    const area = obj.width * obj.heigth;

    console.log(area)
  }

  return (
    <div className="rounded-2xl group shadow-lg mt-4 ms-4 md:w-6/12 lg:w-3/12 overflow-hidden">
      <img
        src={laptop}
        className="object-contain w-full h-[200px] md:h-[250px] lg:h-[280px] group-hover:scale-110 transition"
        alt="Laptop Image"
      />
      <div className="p-5">
        <h3 className="text-teal-900 font-bold text-2xl mb-2">
          {product.name}
        </h3>

        <div className="flex gap-4 items-stretch mb-4">
          <span className=" bg-amber-200 text-amber-700 p-4 w-fit group-hover:bg-amber-500  grid place-content-center rounded">
            {product.rating}
          </span>
          <span className=" font-bold text-base bg-teal-100 text-teal-800 p-2 rounded w-fit grid place-content-center">
            ${product.price}
          </span>
          <span className="text-neutral-800 font-medium line-through text-base  grid place-content-center bg-transparent">
            ${product.oldPrice}
          </span>
        </div>

        <p className="text-neutral-800 text-base">{product.description}</p>

        <button
          className="px-6 py-4 rounded-lg text-white bg-teal-600 hover:bg-teal-700 transition border-0 cursor-pointer w-full mt-5 focus-visible:border focus-visible:bg-teal-800 focus-visible:border-teal-700 "
          onClick={calculateObj}
        >
          Add to Cart Button
        </button>
      </div>
    </div>
  );
}
