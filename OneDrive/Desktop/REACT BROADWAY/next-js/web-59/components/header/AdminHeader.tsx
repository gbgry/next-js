import Image from "next/image"
export default function AdminHeader(){
    return(
         <header className="w-full bg-gray-100 shadow p-3">
            <section className="mx-10 flex justify-between items-center">
              <div>
                <Image src={"/logo.svg"} width={80} height={80} alt="logo" />
              </div>
              <div>
                <p>Sandesh Bhattrai</p>
              </div>
            </section>
          </header>
    )
}