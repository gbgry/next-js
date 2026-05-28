import Link from "next/link";

export default function HomeCategoryGrid() {
  return (
    <>
      <section className="mt-6 px-4 md:px-8" aria-labelledby="category-heading">
        <div className="max-w-7xl mx-auto">
          <h2
            id="category-heading"
            className="text-2xl font-bold text-slate-900 mb-8"
          >
            Top Categories
          </h2>

          <ul className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 sm:gap-6">
            <li>
              <Link
                href="/category/smartphones"
                className="block bg-gray-200 hover:scale-105 transition duration-500 p-3 rounded-md shadow-lg overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <div className="aspect-square rounded-full overflow-hidden mx-auto">
                  <img
                    src="https://cdn.dummyjson.com/product-images/smartphones/iphone-5s/thumbnail.webp"
                    alt="Ethnic Wear clothing"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="mt-4 text-center">
                  <h3 className="text-slate-900 text-sm font-semibold">
                  Smart Phones
                  </h3>
                  <p className="text-xs mt-1 text-slate-600">Up to 40% off</p>
                </div>
              </Link>
            </li>

            <li>
              <Link
                href="/category/festive-and-traditional"
                className="block bg-gray-200 hover:scale-105 transition duration-500 p-3 rounded-md shadow-lg overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <div className="aspect-square rounded-full overflow-hidden mx-auto">
                  <img
                    src="https://readymadeui.com/images/fashion-img-2.webp"
                    alt="Festive & Traditional outfits"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="mt-4 text-center">
                  <h3 className="text-slate-900 text-sm font-semibold">
                    Festive & Traditional
                  </h3>
                  <p className="text-xs mt-1 text-slate-600">Fresh looks</p>
                </div>
              </Link>
            </li>

            <li>
              <Link
                href="/category/casual-everyday-wear"
                className="block bg-gray-200 hover:scale-105 transition duration-500 p-3 rounded-md shadow-lg overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <div className="aspect-square rounded-full overflow-hidden mx-auto">
                  <img
                    src="https://readymadeui.com/images/fashion-img-7.webp"
                    alt="Casual Everyday Wear"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="mt-4 text-center">
                  <h3 className="text-slate-900 text-sm font-semibold">
                    Casual Everyday Wear
                  </h3>
                  <p className="text-xs mt-1 text-slate-600">Up to 30% off</p>
                </div>
              </Link>
            </li>

            <li>
              <a
                href="#"
                className="block bg-gray-200 hover:scale-105 transition duration-500 p-3 rounded-md shadow-lg overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <div className="aspect-square rounded-full overflow-hidden mx-auto">
                  <img
                    src="https://readymadeui.com/images/fashion-img-4.webp"
                    alt="Street Style collection"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="mt-4 text-center">
                  <h3 className="text-slate-900 text-sm font-semibold">
                    Street Style
                  </h3>
                  <p className="text-xs mt-1 text-slate-600">
                    Exclusive styles
                  </p>
                </div>
              </a>
            </li>

            <li>
              <a
                href="#"
                className="block bg-gray-200 hover:scale-105 transition duration-500 p-3 rounded-md shadow-lg overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <div className="aspect-square rounded-full overflow-hidden mx-auto">
                  <img
                    src="https://readymadeui.com/images/fashion-img-5.webp"
                    alt="Winter Essentials"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="mt-4 text-center">
                  <h3 className="text-slate-900 text-sm font-semibold">
                    Winter Essentials
                  </h3>
                  <p className="text-xs mt-1 text-slate-600">
                    Top picks for less
                  </p>
                </div>
              </a>
            </li>

            <li>
              <a
                href="#"
                className="block bg-gray-200 hover:scale-105 transition duration-500 p-3 rounded-md shadow-lg overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <div className="aspect-square rounded-full overflow-hidden mx-auto">
                  <img
                    src="https://readymadeui.com/images/fashion-img-6.webp"
                    alt="Summer Collection"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="mt-4 text-center">
                  <h3 className="text-slate-900 text-sm font-semibold">
                    Summer Collection
                  </h3>
                  <p className="text-xs mt-1 text-slate-600">Shop & save 40%</p>
                </div>
              </a>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
