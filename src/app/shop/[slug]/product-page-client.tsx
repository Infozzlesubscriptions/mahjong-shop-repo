"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Minus,
  PackageCheck,
  Plus,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  Truck,
} from "lucide-react";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { ShopProduct } from "@/lib/shop-catalog";

type CartLine = {
  key: string;
  color: string;
  configuration: string;
  quantity: number;
};

const swatchClass = "h-8 w-8 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(7,31,27,0.22)]";

export default function ProductPageClient({ product, relatedProducts }: { product: ShopProduct; relatedProducts: ShopProduct[] }) {
  const [selectedMedia, setSelectedMedia] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name ?? "Standard");
  const [quantity, setQuantity] = useState(1);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const configuration = product.setType ?? product.size;
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  function addToCart() {
    const key = `${selectedColor}-${configuration}`;
    setCart(current => {
      const existing = current.find(item => item.key === key);
      if (existing) return current.map(item => item.key === key ? { ...item, quantity: item.quantity + quantity } : item);
      return [...current, { key, color: selectedColor, configuration, quantity }];
    });
    setCartOpen(true);
  }

  function changeCartQuantity(key: string, amount: number) {
    setCart(current => current.map(item => item.key === key ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item));
  }

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#071F1B]">
      <SiteHeader />
      <main className="pt-24">
        <div className="border-b border-[#D4AF6A]/25 bg-[#FFFDF9] px-5 py-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.16em] text-[#891A1A] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <Link href="/shop" className="hover:underline">Shop</Link><ChevronRight className="h-3 w-3 shrink-0" />
            <Link href="/shop#shop-catalogue" className="hover:underline">{product.category}</Link>
            {product.collection && <><ChevronRight className="h-3 w-3 shrink-0" /><span>{product.collection}</span></>}
            <ChevronRight className="h-3 w-3 shrink-0" /><span className="text-[#071F1B]/55">{product.name}</span>
          </nav>
        </div>

        <section className="bg-[#FFFDF9] px-5 py-8 sm:px-6 sm:py-12 lg:py-16">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(400px,0.92fr)] lg:gap-14">
            <div className="min-w-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#EDE6D8] sm:rounded-3xl">
                <img src={product.media[selectedMedia]} alt={`${product.name}, view ${selectedMedia + 1}`} className="h-full w-full object-cover" />
                <span className="absolute left-4 top-4 rounded-full bg-[#FFFDF9]/92 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#071F1B] backdrop-blur">{product.availability}</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-3 sm:mt-4 sm:gap-4">
                {product.media.map((image, index) => (
                  <button key={image} onClick={() => setSelectedMedia(index)} aria-label={`Show product view ${index + 1}`} className={`aspect-[4/3] overflow-hidden rounded-xl border-2 bg-[#EDE6D8] transition-colors sm:rounded-2xl ${selectedMedia === index ? "border-[#891A1A]" : "border-transparent hover:border-[#D4AF6A]"}`}>
                    <img src={image} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#891A1A]">{product.collection ?? product.subcategory}</p>
              <h1 className="mt-3 text-4xl font-bold leading-[1.05] sm:text-5xl">{product.name}</h1>
              <p className="mt-5 text-lg leading-relaxed text-[#071F1B]/62">{product.summary}</p>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-y border-[#D4AF6A]/30 py-5">
                <p className="text-2xl font-bold">{product.price === null ? "AED price pending" : `AED ${product.price.toLocaleString()}`}</p>
                <span className="rounded-full bg-[#0E5B43]/10 px-4 py-2 text-xs font-semibold text-[#0E5B43]">{product.availability}</span>
              </div>

              <fieldset className="mt-7">
                <legend className="text-sm font-semibold">Colour / design: <span className="font-normal text-[#071F1B]/60">{selectedColor}</span></legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.colors.map((color, index) => (
                    <button key={color.name} onClick={() => { setSelectedColor(color.name); setSelectedMedia(index % product.media.length); }} aria-pressed={selectedColor === color.name} className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm transition-colors ${selectedColor === color.name ? "border-[#891A1A] text-[#891A1A]" : "border-[#D4AF6A]/35 bg-white hover:border-[#891A1A]/40"}`}>
                      <span className={swatchClass} style={{ backgroundColor: color.hex }} />{color.name}{selectedColor === color.name && <Check className="h-3.5 w-3.5" />}
                    </button>
                  ))}
                </div>
              </fieldset>

              <label className="mt-7 block"><span className="text-sm font-semibold">Size / configuration</span><select className="mt-2 h-13 w-full rounded-xl border border-[#D4AF6A]/35 bg-white px-4 text-sm outline-none"><option>{product.size}</option></select></label>
              {product.setType && <div className="mt-5"><p className="text-sm font-semibold">Mahjong type</p><div className="mt-2 rounded-xl border border-[#D4AF6A]/35 bg-white px-4 py-3.5 text-sm">{product.setType}{product.id === "mahjong-success-164-set" ? " · 164 tiles" : ""}</div></div>}

              <div className="mt-7 flex gap-3">
                <div className="flex h-13 items-center rounded-xl border border-[#D4AF6A]/35 bg-white"><button onClick={() => setQuantity(value => Math.max(1, value - 1))} aria-label="Decrease quantity" className="flex h-full w-11 items-center justify-center"><Minus className="h-4 w-4" /></button><span className="w-8 text-center text-sm font-semibold">{quantity}</span><button onClick={() => setQuantity(value => value + 1)} aria-label="Increase quantity" className="flex h-full w-11 items-center justify-center"><Plus className="h-4 w-4" /></button></div>
                <button onClick={addToCart} className="flex h-13 flex-1 items-center justify-center gap-2 rounded-xl bg-[#891A1A] px-5 font-semibold text-white transition-colors hover:bg-[#6E1515]"><ShoppingBag className="h-4 w-4" /> Add to cart</button>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#071F1B]/48">Final price, specifications, package contents and availability will be confirmed before payment.</p>

              <div className="mt-7 grid grid-cols-3 divide-x divide-[#D4AF6A]/25 rounded-2xl border border-[#D4AF6A]/30 bg-[#F8F5EF] py-4 text-center">
                {[[ShieldCheck, "Quality checked"], [Truck, "UAE delivery"], [PackageCheck, "Clear contents"]].map(([Icon, label]) => <div key={String(label)} className="px-2"><Icon className="mx-auto h-5 w-5 text-[#891A1A]" /><p className="mt-2 text-[10px] font-semibold leading-tight sm:text-xs">{String(label)}</p></div>)}
              </div>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-6 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#891A1A]">Product particulars</p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Specifications</h2>
              <dl className="mt-6 divide-y divide-[#D4AF6A]/22 overflow-hidden rounded-2xl border border-[#D4AF6A]/30 bg-[#FFFDF9] px-5 sm:px-6">
                {product.specs.map(spec => <div key={spec.label} className="grid gap-1 py-4 text-sm sm:grid-cols-[190px_1fr]"><dt className="font-semibold">{spec.label}</dt><dd className="leading-relaxed text-[#071F1B]/60">{spec.value}</dd></div>)}
              </dl>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#891A1A]">In the package</p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">What is included</h2>
              <div className="mt-6 rounded-2xl border border-[#D4AF6A]/30 bg-[#071F1B] p-6 text-white">
                <ul className="space-y-4">{product.contents.map(item => <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-white/70"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D4AF6A] text-[#071F1B]"><Check className="h-3 w-3" /></span>{item}</li>)}</ul>
                <div className="mt-6 border-t border-[#D4AF6A]/20 pt-5 text-xs leading-relaxed text-white/48">Racks, rulers, cards and carrying cases are included only where explicitly stated in the final product listing.</div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#EDE6D8] px-5 py-16 sm:px-6 lg:py-20">
          <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
            {[
              { icon: Check, title: "Compatibility", copy: product.compatibility },
              { icon: Ruler, title: "Care guidance", copy: product.care },
              { icon: Truck, title: "Delivery & returns", copy: "Available delivery methods, charges, timing, taxes and the applicable returns policy will be shown before payment." },
            ].map(item => <div key={item.title} className="rounded-3xl border border-[#D4AF6A]/30 bg-[#FFFDF9] p-7"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#071F1B] text-[#D4AF6A]"><item.icon className="h-5 w-5" /></div><h3 className="mt-5 text-2xl font-bold">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-[#071F1B]/60">{item.copy}</p></div>)}
          </div>
        </section>

        {relatedProducts.length > 0 && <section className="px-5 py-16 sm:px-6 lg:py-24"><div className="mx-auto max-w-7xl"><div className="flex items-end justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#891A1A]">Continue browsing</p><h2 className="mt-2 text-3xl font-bold sm:text-4xl">You may also like</h2></div><Link href="/shop#shop-catalogue" className="hidden items-center gap-2 text-sm font-semibold text-[#891A1A] hover:underline sm:flex">View all <ChevronRight className="h-4 w-4" /></Link></div><div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">{relatedProducts.map(item => <Link key={item.id} href={`/shop/${item.id}`} className="group min-w-0"><div className="aspect-[4/5] overflow-hidden rounded-2xl bg-[#EDE6D8]"><img src={item.image} alt={item.alt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div><p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#891A1A]">{item.collection ?? item.category}</p><h3 className="mt-1 font-serif font-bold leading-snug group-hover:text-[#891A1A] sm:text-lg">{item.name}</h3><p className="mt-1 text-xs text-[#071F1B]/55">AED price pending</p></Link>)}</div></div></section>}

        <div className="px-5 pb-16 sm:px-6"><Link href="/shop#shop-catalogue" className="mx-auto flex w-fit items-center gap-2 rounded-full border border-[#891A1A]/30 bg-white px-5 py-3 text-sm font-semibold text-[#891A1A] transition-colors hover:bg-[#891A1A] hover:text-white"><ArrowLeft className="h-4 w-4" /> Back to all products</Link></div>
      </main>
      <SiteFooter />

      <button onClick={() => setCartOpen(true)} aria-label={`Open cart with ${cartCount} items`} className="fixed bottom-5 right-5 z-30 flex h-14 items-center gap-2 rounded-full bg-[#891A1A] px-5 font-semibold text-white shadow-2xl transition-transform hover:scale-105"><ShoppingCart className="h-5 w-5" /><span className="hidden sm:inline">Cart</span>{cartCount > 0 && <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1 text-xs text-[#891A1A]">{cartCount}</span>}</button>

      <Sheet open={cartOpen} onOpenChange={setCartOpen}>
        <SheetContent className="flex h-full w-full flex-col border-[#D4AF6A]/35 bg-[#FFFDF9] p-0 sm:max-w-md">
          <SheetHeader className="border-b border-[#D4AF6A]/25 p-6 pr-12 text-left"><SheetTitle className="font-serif text-2xl">Your cart</SheetTitle><SheetDescription>Review the exact selected product, colour and configuration.</SheetDescription></SheetHeader>
          <div className="flex-1 overflow-y-auto p-6">
            {cart.length === 0 ? <div className="flex h-full flex-col items-center justify-center text-center"><div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#071F1B]/5"><ShoppingBag className="h-7 w-7 text-[#891A1A]" /></div><h3 className="mt-5 text-2xl font-bold">Your cart is empty</h3><p className="mt-2 text-sm text-[#071F1B]/55">Choose a colour and add this product to begin.</p></div> : <div className="space-y-5">{cart.map(item => <div key={item.key} className="grid grid-cols-[84px_1fr] gap-4 border-b border-[#D4AF6A]/25 pb-5"><img src={product.image} alt="" className="h-24 w-21 rounded-xl object-cover" /><div className="min-w-0"><div className="flex items-start justify-between gap-2"><div><p className="font-semibold leading-snug">{product.name}</p><p className="mt-1 text-xs text-[#071F1B]/55">{item.color} · {item.configuration}</p><p className="mt-1 text-[11px] text-[#071F1B]/45">Unit price: AED pending</p></div><button onClick={() => setCart(current => current.filter(entry => entry.key !== item.key))} aria-label={`Remove ${product.name}`} className="text-[#071F1B]/35 hover:text-[#891A1A]"><Trash2 className="h-4 w-4" /></button></div><div className="mt-3 flex items-end justify-between"><div className="flex h-8 items-center rounded-lg border border-[#D4AF6A]/35"><button onClick={() => changeCartQuantity(item.key, -1)} aria-label="Decrease quantity" className="h-full px-2"><Minus className="h-3 w-3" /></button><span className="w-6 text-center text-xs font-semibold">{item.quantity}</span><button onClick={() => changeCartQuantity(item.key, 1)} aria-label="Increase quantity" className="h-full px-2"><Plus className="h-3 w-3" /></button></div><div className="text-right"><p className="text-[10px] uppercase tracking-wider text-[#071F1B]/45">Line total</p><p className="text-sm font-semibold">AED pending</p></div></div></div></div>)}</div>}
          </div>
          {cart.length > 0 && <div className="border-t border-[#D4AF6A]/25 bg-[#F8F5EF] p-6"><div className="space-y-2 text-sm"><div className="flex justify-between"><span className="text-[#071F1B]/60">Subtotal</span><span className="font-semibold">AED pending</span></div><div className="flex justify-between"><span className="text-[#071F1B]/60">Delivery</span><span>Calculated before payment</span></div><div className="flex justify-between"><span className="text-[#071F1B]/60">Taxes</span><span>Shown before payment</span></div></div><div className="mt-4 border-t border-[#D4AF6A]/25 pt-4"><div className="flex justify-between text-lg font-bold"><span>Total</span><span>Pending confirmation</span></div><p className="mt-2 text-xs leading-relaxed text-[#071F1B]/50">Checkout will be enabled once confirmed AED price, availability, delivery and tax details are loaded.</p></div><button disabled className="mt-5 h-12 w-full cursor-not-allowed rounded-xl bg-[#071F1B]/35 font-semibold text-white">Checkout available at launch</button></div>}
        </SheetContent>
      </Sheet>
    </div>
  );
}
