import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <>
      <header className="w-full bg-white shadow-lg">
        <section className="w-full p-5 xl:max-w-7xl xl:mx-auto flex items-center justify-between">
          <div className="w-25">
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
          <nav>
            <ul className="flex gap-5">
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
          <nav>auth</nav>
        </section>
      </header>
    </>
  );
}
