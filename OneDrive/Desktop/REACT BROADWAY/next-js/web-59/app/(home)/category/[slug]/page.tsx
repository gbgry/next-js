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
              <li className="bg-gray-50 transition-all duration-300 relative rounded-md hover:shadow-lg">
                <Link
                  href="/product/hp-polycarbonate-laptop-15s-amd-15.6-iinch-39-6cm"
                  className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                >
                  <div className="w-full aspect-8/6 p-4 pb-0">
                    <img
                      src="https://readymadeui.com/images/laptop2.webp"
                      alt="HP Polycarbonate Laptop 15S"
                      className="w-full h-full object-contain object-bottom"
                    />
                  </div>

                  <div className="p-6">
                    <hr className="border-slate-300 mb-6" />
                    <div>
                      <h3 className="text-base text-slate-900 font-semibold leading-relaxed">
                        HP Polycarbonate Laptop 15S, AMD, 15.6-IInch (39.6 Cm)
                      </h3>
                      <p className="text-base text-slate-600 font-semibold mt-4">
                        $600
                      </p>
                    </div>

                    <div className="flex items-center flex-wrap gap-3 mt-6">
                      <div
                        className="flex justify-center gap-2"
                        role="img"
                        aria-label="Rated 4 out of 5 stars"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#ffc107]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#ffc107]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#ffc107]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#ffc107]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#CED5D8]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                      </div>
                      <p className="text-sm font-medium text-slate-600">
                        (102)
                      </p>
                    </div>
                  </div>
                </Link>
              </li>

              <li className="bg-gray-50 transition-all duration-300 relative rounded-md hover:shadow-lg">
                <a
                  href="#"
                  className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                >
                  <div className="w-full aspect-8/6 p-4 pb-0">
                    <img
                      src="https://readymadeui.com/images/laptop3.webp"
                      alt="ASUS Vivobook 15"
                      className="w-full h-full object-contain object-bottom"
                    />
                  </div>

                  <div className="p-6">
                    <hr className="border-slate-300 mb-6" />
                    <div>
                      <h3 className="text-base text-slate-900 font-semibold leading-relaxed">
                        ASUS Vivobook 15, Intel Core i3-1220P 12th Gen
                      </h3>
                      <p className="text-base text-slate-600 font-semibold mt-4">
                        $550
                      </p>
                    </div>

                    <div className="flex items-center flex-wrap gap-3 mt-6">
                      <div
                        className="flex justify-center gap-2"
                        role="img"
                        aria-label="Rated 3 out of 5 stars"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#ffc107]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#ffc107]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#ffc107]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#CED5D8]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#CED5D8]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                      </div>
                      <p className="text-sm font-medium text-slate-600">(82)</p>
                    </div>
                  </div>
                </a>
              </li>

              <li className="bg-gray-50 transition-all duration-300 relative rounded-md hover:shadow-lg">
                <a
                  href="#"
                  className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                >
                  <div className="w-full aspect-8/6 p-4 pb-0">
                    <img
                      src="https://readymadeui.com/images/laptop1.webp"
                      alt="Lenovo V15 Intel Celeron N4500 15.6"
                      className="w-full h-full object-contain object-bottom"
                    />
                  </div>

                  <div className="p-6">
                    <hr className="border-slate-300 mb-6" />
                    <div>
                      <h3 className="text-base text-slate-900 font-semibold leading-relaxed">
                        Lenovo V15 Intel Celeron N4500 15.6" (39.62 cm)
                      </h3>
                      <p className="text-base text-slate-600 font-semibold mt-4">
                        $570
                      </p>
                    </div>

                    <div className="flex items-center flex-wrap gap-3 mt-6">
                      <div
                        className="flex justify-center gap-2"
                        role="img"
                        aria-label="Rated 5 out of 5 stars"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#ffc107]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#ffc107]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#ffc107]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#ffc107]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#ffc107]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                      </div>
                      <p className="text-sm font-medium text-slate-600">(60)</p>
                    </div>
                  </div>
                </a>
              </li>

              <li className="bg-gray-50 transition-all duration-300 relative rounded-md hover:shadow-lg">
                <a
                  href="#"
                  className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                >
                  <div className="w-full aspect-8/6 p-4 pb-0">
                    <img
                      src="https://readymadeui.com/images/laptop4.webp"
                      alt="acer Aspire 3"
                      className="w-full h-full object-contain object-bottom"
                    />
                  </div>

                  <div className="p-6">
                    <hr className="border-slate-300 mb-6" />
                    <div>
                      <h3 className="text-base text-slate-900 font-semibold leading-relaxed">
                        Acer One 14 AMD Ryzen 3 (8GB RAM/256GB SSD/AMD)
                      </h3>
                      <p className="text-base text-slate-600 font-semibold mt-4">
                        $520
                      </p>
                    </div>

                    <div className="flex items-center flex-wrap gap-3 mt-6">
                      <div
                        className="flex justify-center gap-2"
                        role="img"
                        aria-label="Rated 4 out of 5 stars"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#ffc107]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#ffc107]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#ffc107]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#CED5D8]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                      </div>
                      <p className="text-sm font-medium text-slate-600">
                        (102)
                      </p>
                    </div>
                  </div>
                </a>
              </li>

              <li className="bg-gray-50 transition-all duration-300 relative rounded-md hover:shadow-lg">
                <a
                  href="#"
                  className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                >
                  <div className="w-full aspect-8/6 p-4 pb-0">
                    <img
                      src="https://readymadeui.com/images/laptop5.webp"
                      alt="dell Inspiron 15 3520"
                      className="w-full h-full object-contain object-bottom"
                    />
                  </div>

                  <div className="p-6">
                    <hr className="border-slate-300 mb-6" />
                    <div>
                      <h3 className="text-base text-slate-900 font-semibold leading-relaxed">
                        Dell 15 Laptop, 8GB/ 1TB+256GB SSD/15.6
                      </h3>
                      <p className="text-base text-slate-600 font-semibold mt-4">
                        $570
                      </p>
                    </div>

                    <div className="flex items-center flex-wrap gap-3 mt-6">
                      <div
                        className="flex justify-center gap-2"
                        role="img"
                        aria-label="Rated 3 out of 5 stars"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#ffc107]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#ffc107]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#ffc107]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#CED5D8]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#CED5D8]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                      </div>
                      <p className="text-sm font-medium text-slate-600">(99)</p>
                    </div>
                  </div>
                </a>
              </li>

              <li className="bg-gray-50 transition-all duration-300 relative rounded-md hover:shadow-lg">
                <a
                  href="#"
                  className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                >
                  <div className="w-full aspect-8/6 p-4 pb-0">
                    <img
                      src="https://readymadeui.com/images/laptop6.webp"
                      alt="samsung Galaxy Book2 Pro 360"
                      className="w-full h-full object-contain object-bottom"
                    />
                  </div>

                  <div className="p-6">
                    <hr className="border-slate-300 mb-6" />
                    <div>
                      <h3 className="text-base text-slate-900 font-semibold leading-relaxed">
                        Samsung 15 Laptop, 8GB/ 1TB+256GB SSD/15.6
                      </h3>
                      <p className="text-base text-slate-600 font-semibold mt-4">
                        $770
                      </p>
                    </div>

                    <div className="flex items-center flex-wrap gap-3 mt-6">
                      <div
                        className="flex justify-center gap-2"
                        role="img"
                        aria-label="Rated 4 out of 5 stars"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#ffc107]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#ffc107]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#ffc107]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#ffc107]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-4 fill-[#CED5D8]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="m23.363 8.584-7.378-1.127L12.678.413c-.247-.526-1.11-.526-1.357 0L8.015 7.457.637 8.584a.75.75 0 0 0-.423 1.265l5.36 5.494-1.267 7.767a.75.75 0 0 0 1.103.777L12 20.245l6.59 3.643a.75.75 0 0 0 1.103-.777l-1.267-7.767 5.36-5.494a.75.75 0 0 0-.423-1.266z"
                            data-original="#ffc107"
                          />
                        </svg>
                      </div>
                      <p className="text-sm font-medium text-slate-600">
                        (102)
                      </p>
                    </div>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </section>
      </section>
    </>
  );
}
