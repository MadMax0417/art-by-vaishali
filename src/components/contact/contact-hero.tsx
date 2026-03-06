export function ContactHero() {
  return (
    <section className="border-b border-white/10 px-4 py-14 md:px-8">
      <div
        className="mx-auto w-full max-w-6xl rounded-[30px] border border-violet-200/10 p-10 text-center md:p-16"
        style={{
          background:
            "linear-gradient(160deg, rgba(104,61,149,0.82), rgba(39,22,69,0.86)), radial-gradient(circle at 20% 30%, rgba(255,125,163,0.25), transparent 45%), radial-gradient(circle at 80% 20%, rgba(255,179,110,0.24), transparent 38%), radial-gradient(circle at 75% 80%, rgba(160,109,255,0.2), transparent 44%)",
        }}
      >
        <h1 className="font-display mx-auto max-w-4xl text-5xl leading-[0.95] text-white md:text-7xl">
          Get in touch to bring your walls to life
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-violet-100/90">
          I&apos;d love to hear from you! Whether it&apos;s a commission or just a
          hello, feel free to reach out.
        </p>
      </div>
    </section>
  );
}
