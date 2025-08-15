import Image from "next/image";

export default function Hero() {
  return (
    <section>
      <div className="flex align-center justify-center h-dvh">
        <Image
          src="/pexels-pedrofurtadoo-29138673.jpg"
          alt="Description of the image"
          width={500}
          height={300}
          className="w-full h-full object-cover"
        />
      </div>
      <article className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-10">
        <h1 className="text-4xl font-black hero-heading w-full lg:text-8xl md:text-7xl sm:text-6xl">
          Who needs budgets?
        </h1>
        <p className="mt-2 text-gray-400 font-sans text-xl">
          Spend Like No One’s Watching
        </p>
        <a
          href="/products"
          className="mt-8 bg-white text-black py-3 px-4 rounded w-full font-sans font-bold border-[0.5px] text-sm sm:w-1/2 cursor-pointer hover:bg-zinc-950 hover:text-white hover:border-white transition-all duration-800"
        >
          Shop Now
        </a>
      </article>
    </section>
  );
}
