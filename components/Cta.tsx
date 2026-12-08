import Link from 'next/link';

export function Cta({ title, text, button }: { title: string; text: string; button: string }) {
  return (
    <section className="px-5 pb-20">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-plum px-8 py-14 text-center text-white sm:px-14">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(214,78,112,0.5),transparent_45%),radial-gradient(circle_at_90%_90%,rgba(185,132,47,0.4),transparent_40%)]"
        />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-white/80">{text}</p>
          <Link href="/contact" className="btn btn-light mt-8">
            {button}
          </Link>
        </div>
      </div>
    </section>
  );
}
