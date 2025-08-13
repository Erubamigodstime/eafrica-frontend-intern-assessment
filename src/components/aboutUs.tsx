export default function AboutUs() {
  return (
    <section className="py-24 px-8 flex flex-col justify-center gap-8 md:flex-row">
      <article className="container">
        <h2 className="text-4xl font-bold font-heading mb-4">Own your look</h2>
        <p className="text-lg text-gray-400 font-sans">
          We’re here to dress the <span className="font-black">you</span> that
          turns heads without trying. From cut to color, every piece is crafted
          to fit your body, fuel your confidence, and let your style speak
          louder than words. This isn’t just fashion, it’s your signature.
        </p>
      </article>

      <div className="aspect-w-16 aspect-h-9">
        <video
          src="/about-video.mp4"
          muted
          loop
          autoPlay
          className="w-full h-full object-cover rounded-lg"
        />
      </div>
    </section>
  );
}
