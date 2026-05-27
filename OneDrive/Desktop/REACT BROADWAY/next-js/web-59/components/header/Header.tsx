import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <>
      <header className="w-full bg-white shadow-lg">
        <section className="w-full bg-blue-50">
          <div className="w-full px-5 py-2 xl:max-w-7xl xl:mx-auto flex items-center justify-end">
            <nav>
              <ul className="flex gap-7">
                <li>
                  <Link
                    className="text-sm font-medium hover:underline hover:bg-amber-800 bg-secondary text-secondary-50 p-1 px-5 rounded-lg"
                    href={"/login"}
                  >
                    Login
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-sm font-medium hover:underline hover:bg-amber-800 bg-secondary text-secondary-50 p-1 px-5 rounded-lg"
                    href={"/register"}
                  >
                    Register
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </section>
        <div className="w-full p-5 xl:max-w-7xl xl:mx-auto flex items-center justify-between">
          <div className="w-30">
            {/* <img src="https://placehold.co/100x100" alt="" /> */}
            <Link href={"/"}>
              <Image
                src={
                  "https://broadwayinfosys.com/uploads/logo/1761457465_63567.svg"
                }
                alt="logo"
                width={100}
                height={100}
                className="w-full h-auto"
                loading="eager"
              />
            </Link>
          </div>
          <nav className="hidden lg:block">
            <ul className="flex gap-7">
              <li>
                <Link
                  className="text-lg font-semibold text-indigo-950 hover:underline hover:text-indigo-800"
                  href={"/"}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  className="text-lg font-semibold text-indigo-950 hover:underline hover:text-indigo-800"
                  href={"/categories"}
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link
                  className="text-lg font-semibold text-indigo-950 hover:underline hover:text-indigo-800"
                  href={"/products"}
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  className="text-lg font-semibold text-indigo-950 hover:underline hover:text-indigo-800"
                  href={"/about-us"}
                >
                  About-us
                </Link>
              </li>
              <li>
                <Link
                  className="text-lg font-semibold text-indigo-950 hover:underline hover:text-indigo-800"
                  href={"/contact-us"}
                >
                  Contact-us
                </Link>
              </li>
              <li>
                <Link
                  className="text-lg font-semibold text-indigo-950 hover:underline hover:text-indigo-800"
                  href={"/privacy-policy"}
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
