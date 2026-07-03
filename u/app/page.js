import Image from "next/image";
import localFont from "next/font/local";
import Link from "next/link";
import Shorten from "./shorten/page";


const poppins = localFont({
  src: "/Poppins-ExtraBold.ttf",
  variable: "--font-poppins",
  weight: "100 900",
});

export default function Home() {
  return (
    <>
    <main className="bg-purple-100">
      <section className="grid grid-cols-2 h-[50vh]">
        <div className="flex flex-col gap-4 items-center justify-center">
          <p className={`text-3xl font-bold ${poppins.className}`}>The best URL shortener in the market</p>
          <p className="px-56 text-center">
            We are the most straightfoward URL Shortener in the world.
          </p>
          <div className='flex gap-3 justify-start'>
            <Link href="/shorten"> <button className='bg-purple-500 rounded-lg shadow-lg p-3 py-1 text-white  font-bold'> Try Now </button></Link>
            <Link href="/github"> <button className='bg-purple-500 rounded-lg shadow-lg p-3 py-1 text-white  font-bold'> Github </button></Link>
          </div>
        </div>
        <div className=" flex justify-start relative">
          <Image className="mix-blend-darken" alt="An image of an vector" src={"/vector.png"} fill={true} />
        </div>
      </section>
    </main>
    </>
  );
}
