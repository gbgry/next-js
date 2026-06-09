import { Metadata } from "next";
import Link from "next/link";

// export const metadata: Metadata= {
//     title: "Category Detail of .... || Ecommerce Page",
//     description: "All the products listing from some category Detail"
// }

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> => {
  const paramData = await params;
  return {
    title: `Category Detail of ${paramData?.slug} || Ecommerce Page`,
    description: "All the products listing from some category Detail",
  } as Metadata;
};

export default async function CategoryDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const paramData = await params;

  const response = await fetch(
    "https://dummyjson.com/products/category/" + paramData.slug,
  );
  const productList = await response.json();

  return (
    <>
      <section>
        <section
          className="mt-6 px-4 md:px-8"
          aria-labelledby="products-heading"
        >
          <div className="mx-auto max-w-3xl lg:max-w-7xl">
            <div className="border-b border-slate-300 pb-6 mb-8 md:mb-12">
              <h2
                id="products-heading"
                className="text-2xl font-bold text-slate-900"
              >
                Category Detail of: <em>"{paramData.slug}"</em>
              </h2>
              <p className="text-base text-slate-600 mt-4">
                Explore the most popular and high-performance laptops available
                right now.
              </p>
            </div>

            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
              {productList &&
                productList.products.map(
                  (prod: {
                    id: number;
                    thumbnail: string;
                    title: string;
                    price: number;
                    rating: number;
                    reviews: Array<Record<string, string>>;
                  }) => (
                    <li
                      key={prod.id}
                      className="bg-gray-50 transition-all duration-300 relative rounded-md hover:shadow-lg"
                    >
                      <Link
                        href={`/product/${prod.id}`}
                        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                      >
                        <div className="w-full aspect-8/6 p-4 pb-0">
                          <img
                            src={prod.thumbnail}
                            alt={prod.title}
                            className="w-full h-full object-contain object-bottom"
                          />
                        </div>

                        <div className="p-6">
                          <hr className="border-slate-300 mb-6" />
                          <div>
                            <h3 className="text-base text-slate-900 font-semibold leading-relaxed">
                              {prod.title}
                            </h3>
                            <p className="text-base text-slate-600 font-semibold mt-4">
                              {Intl.NumberFormat("us", {
                                style: "currency",
                                currency: "usd",
                              }).format(prod.price)}
                            </p>
                          </div>

                          <div className="flex items-center flex-wrap gap-3 mt-6">
                            <div
                              className="flex justify-center gap-2"
                              role="img"
                              aria-label="Rated 4 out of 5 stars"
                            >
                              {[1, 2, 3, 4, 5].map((rate: number) => (
                                <svg
                                  key={rate}
                                  xmlns="http://www.w3.org/2000/svg"
                                  className={`size-4 ${Math.ceil(prod.rating) >= rate ? "fill-[#ffc107]" : "fill-[#CED5D8]"}`}
                                  viewBox="0 0 24 24"
                                  aria-hidden="true"
                                >
                                  <path
                                    d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                                    data-original="#ffc107"
                                  />
                                </svg>
                              ))}
                            </div>
                            <p className="text-sm font-medium text-slate-600">
                              {prod.reviews.length}
                            </p>
                          </div>
                        </div>
                      </Link>
                    </li>
                  ),
                )}
            </ul>
          </div>
        </section>
      </section>
    </>
  );
}
