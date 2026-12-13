
import Link from "next/link";
import Image from "next/image";

import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { PRODUCTS_QUERY } from "@/sanity/lib/queries";

type Product = {
  _id: string;
  name: string;
  slug: {
    current: string;
  };
  image: Parameters<typeof urlFor>[0];
  popular?: boolean;
  collection?: string;
  description?: string;
  size?: string;
};

function ProductCard({
  item,
  showBadges,
}: {
  item: Product;
  showBadges?: boolean;
}) {
  return (
    <Link
      href={`/products/${item.slug.current}`}
      className="group block"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#171714]">
        {item.image && (
          <Image
            src={urlFor(item.image).width(900).url()}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}

        {showBadges && (
          <div className="absolute top-3 left-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-black/70 px-3 py-1 text-[10px] text-white backdrop-blur">
              Handmade
            </span>

            {item.popular && (
              <span className="rounded-full bg-[#b38b59] px-3 py-1 text-[10px] text-black">
                Popularno
              </span>
            )}
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>

      <div className="mt-4 text-center">
        <h3 className="font-serif text-base text-[#d0ad7e] transition-colors group-hover:text-white md:text-lg">
          {item.name}
        </h3>
        <p className="mt-1 text-xs tracking-widest text-white/40">
          POGLEDAJ TERARIJUM
        </p>
      </div>
    </Link>
  );
}

export default async function Products({
  showBadges,
}: {
  showBadges?: boolean;
}) {
  const products: Product[] = await client.fetch(PRODUCTS_QUERY);

  const normalize = (value?: string) =>
    value?.trim().toLowerCase() ?? "";

  const obsidian = products.filter(
    (item) => normalize(item.collection) === "obsidian"
  );

  const hexa = products.filter(
    (item) => normalize(item.collection) === "hexa grove"
  );

  const velaris = products.filter(
    (item) => normalize(item.collection) === "velaris line"
  );

  const assignedIds = new Set(
    [...obsidian, ...hexa, ...velaris].map((item) => item._id)
  );

  const otherProducts = products.filter(
    (item) => !assignedIds.has(item._id)
  );

  return (
    <section className="overflow-hidden bg-[#090a08] text-white">

      {/* NASLOV */}
      <div className="px-6 pb-16 pt-16 text-center md:pb-20 md:pt-24">
        <p className="mb-5 text-[10px] uppercase tracking-[0.6em] text-[#b38b59]">
          Terram Studio
        </p>

        <h2 className="font-serif text-4xl text-[#d6b58b] md:text-6xl">
          Naši terarijumi
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/50">
          Ručno oblikovani mali ekosistemi.
          Svaki terarijum predstavlja jedinstven spoj
          prirode, geometrije i dizajna.
        </p>
      </div>

      
{/* OBSIDIAN KOLEKCIJA */}
{obsidian.length > 0 && (
  <section className="relative isolate overflow-hidden border-y border-[#b38b59]/20 px-6 py-16 md:py-24">

    {/* POZADINSKA SLIKA */}
    <div
      className="absolute inset-0 -z-20 bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/obsidian-bg.png')",
      }}
    />

    {/* TAMNI OVERLAY */}
    <div className="absolute inset-0 -z-10 bg-black/20" />

    {/* DODATNI GRADIENT */}
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/60 via-black/30 to-black/60" />

    {/* SADRŽAJ KOLEKCIJE */}
    <div className="relative z-10">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[260px_1fr] lg:gap-16">

        <div className="flex flex-col justify-center">
          <p className="mb-4 text-xs uppercase tracking-[0.5em] text-[#b38b59]">
            Kolekcija
          </p>

          <h3 className="font-serif text-5xl text-[#d6b58b] md:text-6xl">
            Obsidian
          </h3>

          <p className="mt-6 text-sm leading-7 text-white/70">
            Inspirisana snagom prirodnih formacija
            i dubinom šumskih ekosistema.
            Obsidian kolekcija spaja sirovu estetiku
            prirode sa preciznim, modernim dizajnom.
          </p>

          <p className="mt-5 text-xs tracking-widest text-[#d6b58b]">
            {obsidian.length} MODELA
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 xl:grid-cols-4">
          {obsidian.map((item) => (
            <ProductCard
              key={item._id}
              item={item}
              showBadges={showBadges}
            />
          ))}
        </div>

      </div>
    </div>

  </section>
)}


      
{/* HEXA GROVE */}
{hexa.length > 0 && (
  <section className="relative isolate overflow-hidden border-b border-[#b38b59]/20 px-6 py-16 md:py-24">

    {/* Pozadinska slika */}
    <div
      className="absolute inset-0 z-0 bg-cover bg-center"
      style={{ backgroundImage: "url('/images/hexa-bg.png')" }}
    />

    {/* Tamni overlay */}
    <div className="absolute inset-0 z-[1] bg-black/25" />

    {/* Gradient za bolju čitljivost */}
    <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/70 via-black/35 to-black/70" />

    {/* Sadržaj sekcije */}
    <div className="relative z-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-20">

        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#171714]">
          {hexa[0].image && (
            <Image
              src={urlFor(hexa[0].image).width(1400).url()}
              alt={hexa[0].name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          )}
        </div>

        <div className="py-6">
          <p className="mb-4 text-xs uppercase tracking-[0.5em] text-[#b38b59]">
            Kolekcija
          </p>

          <h3 className="font-serif text-5xl text-[#d6b58b] md:text-6xl">
            Hexa Grove
          </h3>

          <p className="mt-7 max-w-md text-sm leading-8 text-white/70">
            Geometrijska forma, prirodna ravnoteža.
            Hexa Grove istražuje vertikalnu lepotu
            prirode kroz slojeve mahovine, drveta
            i pažljivo odabranih biljaka.
          </p>

          <Link
            href={`/products/${hexa[0].slug.current}`}
            className="mt-9 inline-flex items-center gap-5 border border-[#b38b59]/70 px-7 py-4 text-xs tracking-widest text-[#d6b58b] transition-all hover:bg-[#b38b59] hover:text-black"
          >
            POGLEDAJ TERARIJUM
            <span>→</span>
          </Link>
        </div>

      </div>

      {hexa.length > 1 && (
        <div className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-6 md:grid-cols-4">
          {hexa.slice(1).map((item) => (
            <ProductCard key={item._id} item={item} showBadges={showBadges} />
          ))}
        </div>
      )}
    </div>
  </section>
)}


      
{/* VELARIS LINE */}
{velaris.length > 0 && (
  <section className="relative isolate overflow-hidden border-b border-[#b38b59]/20 px-6 py-16 md:py-24">

    {/* Pozadinska slika */}
    <div
      className="absolute inset-0 z-0 bg-cover bg-center"
      style={{ backgroundImage: "url('/images/velaris-bg.png')" }}
    />

    {/* Tamni overlay */}
    <div className="absolute inset-0 z-[1] bg-black/15" />

    {/* Gradient za bolju čitljivost */}
    <div className="absolute inset-0 z-[1] bg-gradient-to-l from-black/70 via-black/35 to-black/70" />

    {/* Sadržaj sekcije */}
    <div className="relative z-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-20">

        <div className="order-2 flex flex-col justify-center py-6 md:order-1">
          <p className="mb-4 text-xs uppercase tracking-[0.5em] text-[#b38b59]">
            Kolekcija
          </p>

          <h3 className="font-serif text-5xl text-[#d6b58b] md:text-6xl">
            Velaris Line
          </h3>

          <p className="mt-7 max-w-md text-sm leading-8 text-white/70">
            Elegancija i priroda u savršenom balansu.
            Velaris Line donosi prepoznatljivu
            geometriju, nežne biljne kontraste
            i sofisticiranu formu koja unosi
            poseban karakter u svaki prostor.
          </p>

          <Link
            href={`/products/${velaris[0].slug.current}`}
            className="mt-9 inline-flex w-fit items-center gap-5 border border-[#b38b59]/70 px-7 py-4 text-xs tracking-widest text-[#d6b58b] transition-all hover:bg-[#b38b59] hover:text-black"
          >
            POGLEDAJ TERARIJUM
            <span>→</span>
          </Link>
        </div>

        <div className="relative order-1 aspect-[4/5] overflow-hidden rounded-xl bg-[#171714] md:order-2">
          {velaris[0].image && (
            <Image
              src={urlFor(velaris[0].image).width(1400).url()}
              alt={velaris[0].name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          )}
        </div>

      </div>

      {velaris.length > 1 && (
        <div className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-6 md:grid-cols-4">
          {velaris.slice(1).map((item) => (
            <ProductCard key={item._id} item={item} showBadges={showBadges} />
          ))}
        </div>
      )}
    </div>
  </section>
)}


      {/* OSTALI TERARIJUMI */}
      {otherProducts.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-20">
          <p className="mb-10 text-center font-serif text-3xl text-[#d6b58b]">
            Ostali terarijumi
          </p>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-4">
            {otherProducts.map((item) => (
              <ProductCard
                key={item._id}
                item={item}
                showBadges={showBadges}
              />
            ))}
          </div>
        </section>
      )}

    </section>
  );
}
