"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import {
  shopProducts,
  type ShopCategory,
  type ShopProduct,
} from "@/lib/shop-catalog";

type CategoryFilter = "All" | ShopCategory;

const categories: {
  name: ShopCategory;
  shortName: string;
  description: string;
  image: string;
}[] = [
  {
    name: "Tiles",
    shortName: "Tiles",
    description: "Shop by collection or Mahjong type",
    image: "/game-taiwan.jpg",
  },
  {
    name: "Racks",
    shortName: "Racks",
    description: "Gemstone and Pearl collections",
    image: "/game-american.jpg",
  },
  {
    name: "Rulers",
    shortName: "Rulers",
    description: "For a precise table setup",
    image: "/receive-banner-1.jpg",
  },
  {
    name: "Mats & Table Covers",
    shortName: "Mats & Covers",
    description: "Playing surfaces and table protection",
    image: "/receive-banner-2.jpg",
  },
  {
    name: "Accessories",
    shortName: "Accessories",
    description: "Reading rulers and fishing tokens",
    image: "/guided-games.jpg",
  },
  {
    name: "Cards & Scorecards",
    shortName: "Cards & Scorecards",
    description: "References for every game",
    image: "/game-nml.jpg",
  },
];

const collections = [
  {
    name: "Gemstone Collection",
    description: "Rich jewel tones with confident character.",
    image: "/game-taiwan.jpg",
  },
  {
    name: "Pearl Collection",
    description: "Luminous finishes in a softer palette.",
    image: "/game-american.jpg",
  },
] as const;

const setTypes = [
  {
    name: "Taiwanese",
    label: "Taiwanese Mahjong",
    image: "/game-taiwan.jpg",
  },
  {
    name: "American",
    label: "American Mahjong",
    image: "/game-american.jpg",
  },
  {
    name: "Western",
    label: "Western Mahjong",
    image: "/game-nml.jpg",
  },
  {
    name: "Customised All in One",
    label: "Mahjong Success 164-tile set",
    image: "/hero-banner.jpg",
  },
] as const;

const newArrivalIds = [
  "gemstone-ruby-tile-set",
  "pearl-american-tile-set",
  "mahjong-success-164-set",
  "signature-table-mat",
];

const newArrivals = shopProducts.filter((product) =>
  newArrivalIds.includes(product.id),
);

type CustomSetStep = {
  id: "tiles" | "racks" | "surface" | "finishing";
  number: string;
  label: string;
  prompt: string;
  optional?: boolean;
  productIds: string[];
};

const customSetSteps: CustomSetStep[] = [
  {
    id: "tiles",
    number: "01",
    label: "Choose your tiles",
    prompt: "Select a tile set",
    productIds: [
      "mahjong-success-164-set",
      "gemstone-ruby-tile-set",
      "pearl-american-tile-set",
    ],
  },
  {
    id: "racks",
    number: "02",
    label: "Choose your racks",
    prompt: "Add coordinated playing racks",
    optional: true,
    productIds: ["gemstone-racks", "pearl-racks"],
  },
  {
    id: "surface",
    number: "03",
    label: "Choose your table surface",
    prompt: "Add a mat or protective cover",
    optional: true,
    productIds: ["signature-table-mat", "protective-table-cover"],
  },
  {
    id: "finishing",
    number: "04",
    label: "Choose a finishing piece",
    prompt: "Add a ruler, reading aid or tokens",
    optional: true,
    productIds: ["gemstone-rulers", "reading-rulers", "fishing-tokens"],
  },
];

function scrollToCatalogue() {
  requestAnimationFrame(() => {
    document
      .getElementById("shop-catalogue")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function ProductCard({ product }: { product: ShopProduct }) {
  return (
    <article className="group min-w-0">
      <Link
        href={`/shop/${product.id}`}
        className="relative block aspect-[4/5] overflow-hidden rounded-[1.35rem] bg-[#E9E3D8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#891A1A]"
      >
        <img
          src={product.image}
          alt={product.alt}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />
        <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#071F1B]/45 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="absolute inset-x-3 bottom-3 translate-y-2 rounded-full bg-[#FFFDF9] px-4 py-2.5 text-center text-xs font-bold text-[#071F1B] opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          View product
        </span>
      </Link>

      <div className="pt-4">
        <p className="truncate text-[10px] font-bold uppercase tracking-[0.16em] text-[#891A1A]">
          {product.collection ?? product.subcategory}
        </p>
        <Link
          href={`/shop/${product.id}`}
          className="mt-1 block font-serif text-lg font-bold leading-snug text-[#071F1B] transition-colors hover:text-[#891A1A] sm:text-xl"
        >
          {product.name}
        </Link>
        <p className="mt-1.5 line-clamp-1 text-xs text-[#071F1B]/55">
          {product.setType ? `${product.setType} · ` : ""}
          {product.size}
        </p>
        <div className="mt-3 flex items-end justify-between gap-3">
          <p className="text-sm font-semibold text-[#071F1B]">
            {product.price === null
              ? "AED price pending"
              : `AED ${product.price.toLocaleString()}`}
          </p>
          <div
            className="flex -space-x-1"
            aria-label={`Colours: ${product.colors
              .map((color) => color.name)
              .join(", ")}`}
          >
            {product.colors.slice(0, 4).map((color) => (
              <span
                key={color.name}
                title={color.name}
                className="h-5 w-5 rounded-full border-2 border-[#F8F5EF] shadow-[0_0_0_1px_rgba(7,31,27,0.12)]"
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function CustomSetBuilder() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [previewId, setPreviewId] = useState("mahjong-success-164-set");
  const [selections, setSelections] = useState<
    Record<CustomSetStep["id"], string | null>
  >({
    tiles: null,
    racks: null,
    surface: null,
    finishing: null,
  });

  const isReview = currentStepIndex === customSetSteps.length;
  const activeStep =
    customSetSteps[Math.min(currentStepIndex, customSetSteps.length - 1)];
  const previewProduct =
    shopProducts.find((product) => product.id === previewId) ??
    shopProducts.find((product) => product.id === "mahjong-success-164-set")!;

  function selectProduct(step: CustomSetStep, productId: string) {
    setSelections((current) => ({ ...current, [step.id]: productId }));
    setPreviewId(productId);
  }

  function continueBuilder() {
    if (!activeStep.optional && !selections[activeStep.id]) return;
    setCurrentStepIndex((current) =>
      Math.min(current + 1, customSetSteps.length),
    );
  }

  function skipStep() {
    setSelections((current) => ({ ...current, [activeStep.id]: null }));
    continueBuilder();
  }

  function editStep(index: number) {
    const productId = selections[customSetSteps[index].id];
    if (productId) setPreviewId(productId);
    setCurrentStepIndex(index);
  }

  return (
    <section
      id="customize-your-set"
      className="border-y border-[#D4AF6A]/25 bg-[#071F1B] px-4 py-16 text-[#F8F5EF] sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 max-w-3xl sm:mb-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#D4AF6A]">
            Made for your table
          </p>
          <h2 className="mt-3 font-serif text-4xl font-bold text-[#F4E7C7] sm:text-5xl">
            Customize your set
          </h2>
          <p className="mt-4 leading-relaxed text-white/65">
            Compose your Mahjong set piece by piece. Choose your tiles,
            coordinated racks, playing surface and finishing details, then send
            your selection for a compatibility and availability review.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <div className="relative aspect-video overflow-hidden rounded-[1.75rem] bg-[#0E3128] sm:aspect-[4/3]">
              <img
                src={previewProduct.image}
                alt={previewProduct.alt}
                className="h-full w-full object-cover transition-opacity duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#041B16]/80 via-transparent to-[#041B16]/10" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF6A]">
                  Live preview
                </p>
                <h3 className="mt-2 max-w-lg font-serif text-2xl font-bold text-[#FFF9EC] sm:text-3xl">
                  {previewProduct.name}
                </h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/65">
                  {previewProduct.summary}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-4 gap-2" aria-label="Builder progress">
              {customSetSteps.map((step, index) => {
                const isComplete = Boolean(selections[step.id]);
                const isCurrent = !isReview && currentStepIndex === index;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => editStep(index)}
                    className={`h-2 rounded-full transition-colors ${
                      isCurrent
                        ? "bg-[#D4AF6A]"
                        : isComplete
                          ? "bg-[#0E8A66]"
                          : "bg-white/15"
                    }`}
                    aria-label={`Go to ${step.label}`}
                  />
                );
              })}
            </div>
          </div>

          <div>
            <div className="overflow-hidden rounded-[1.5rem] border border-[#D4AF6A]/25 bg-[#F8F5EF] text-[#071F1B] shadow-2xl shadow-black/10">
              {!isReview ? (
                <>
                  <div className="border-b border-[#D4AF6A]/25 px-5 py-5 sm:px-7 sm:py-6">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#891A1A]">
                        Step {currentStepIndex + 1} of {customSetSteps.length}
                      </p>
                      {activeStep.optional && (
                        <button
                          type="button"
                          onClick={skipStep}
                          className="text-xs font-bold text-[#071F1B]/55 underline-offset-4 hover:text-[#891A1A] hover:underline"
                        >
                          Skip for now
                        </button>
                      )}
                    </div>
                    <h3 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">
                      {activeStep.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#071F1B]/55">
                      {activeStep.prompt}
                      {activeStep.optional ? ". This step is optional." : "."}
                    </p>
                  </div>

                  <div className="grid gap-3 p-4 sm:grid-cols-2 sm:p-5 xl:grid-cols-3">
                    {activeStep.productIds.map((productId) => {
                      const product = shopProducts.find(
                        (item) => item.id === productId,
                      );
                      if (!product) return null;
                      const isSelected =
                        selections[activeStep.id] === product.id;

                      return (
                        <button
                          type="button"
                          key={product.id}
                          onClick={() => selectProduct(activeStep, product.id)}
                          className={`group flex overflow-hidden rounded-[1rem] border-2 bg-[#FFFDF9] text-left transition-all sm:block ${
                            isSelected
                              ? "border-[#0E5B43] shadow-md"
                              : "border-transparent hover:border-[#D4AF6A]"
                          }`}
                        >
                          <span className="relative block h-24 w-24 shrink-0 overflow-hidden bg-[#E9E3D8] sm:aspect-[5/3] sm:h-auto sm:w-full">
                            <img
                              src={product.image}
                              alt=""
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                            {isSelected && (
                              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#0E5B43] text-white shadow-lg">
                                <Check className="h-4 w-4" />
                              </span>
                            )}
                          </span>
                          <span className="block p-4">
                            <span className="block font-serif text-lg font-bold leading-tight">
                              {product.name}
                            </span>
                            <span className="mt-2 block text-[10px] font-bold uppercase tracking-[0.12em] text-[#891A1A]">
                              {product.availability}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-[#D4AF6A]/25 bg-[#EDE6D8]/60 px-4 py-4 sm:px-6">
                    <button
                      type="button"
                      disabled={currentStepIndex === 0}
                      onClick={() =>
                        setCurrentStepIndex((current) => Math.max(current - 1, 0))
                      }
                      className="inline-flex h-11 items-center justify-center rounded-full border border-[#D4AF6A]/40 px-5 text-sm font-bold transition-colors hover:border-[#891A1A]/45 disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      disabled={
                        !activeStep.optional && !selections[activeStep.id]
                      }
                      onClick={continueBuilder}
                      className="inline-flex h-11 min-w-36 items-center justify-center gap-2 rounded-full bg-[#891A1A] px-6 text-sm font-bold text-white transition-colors hover:bg-[#A32020] disabled:cursor-not-allowed disabled:bg-[#071F1B]/20"
                    >
                      {currentStepIndex === customSetSteps.length - 1
                        ? "Review set"
                        : activeStep.optional && !selections[activeStep.id]
                          ? "Skip & continue"
                          : "Continue"}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </>
              ) : (
                <div>
                  <div className="border-b border-[#D4AF6A]/25 px-5 py-6 sm:px-7">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#891A1A]">
                      Your selection
                    </p>
                    <div className="mt-2 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-serif text-3xl font-bold sm:text-4xl">
                          Review your set
                        </h3>
                        <p className="mt-2 text-sm text-[#071F1B]/55">
                          Check each choice before sending your enquiry.
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#D4AF6A]/18 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#891A1A]">
                        Pricing pending
                      </span>
                    </div>
                  </div>

                  <div className="divide-y divide-[#D4AF6A]/20 px-5 sm:px-7">
                    {customSetSteps.map((step, index) => {
                      const product = shopProducts.find(
                        (item) => item.id === selections[step.id],
                      );
                      return (
                        <div
                          key={step.id}
                          className="flex items-center gap-3 py-4"
                        >
                          {product ? (
                            <span className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-[#E9E3D8]">
                              <img
                                src={product.image}
                                alt=""
                                className="h-full w-full object-cover"
                              />
                            </span>
                          ) : (
                            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-[#EDE6D8] font-serif text-xs font-bold text-[#891A1A]">
                              {step.number}
                            </span>
                          )}
                          <span className="min-w-0 flex-1">
                            <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#071F1B]/45">
                              {step.label.replace("Choose ", "")}
                            </span>
                            <span className="mt-1 block truncate font-serif text-base font-bold">
                              {product?.name ?? "Not included"}
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() => editStep(index)}
                            className="text-xs font-bold text-[#891A1A] hover:underline"
                          >
                            Edit
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  <div className="border-t border-[#D4AF6A]/25 bg-[#EDE6D8]/60 p-5 sm:p-6">
                    <Link
                      href="/contact"
                      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#891A1A] px-6 text-sm font-bold text-white transition-colors hover:bg-[#A32020]"
                    >
                      Enquire about this set <ArrowRight className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setCurrentStepIndex(0)}
                      className="mt-3 w-full text-center text-xs font-bold text-[#071F1B]/55 hover:text-[#891A1A] hover:underline"
                    >
                      Start over
                    </button>
                    <p className="mt-4 text-center text-[11px] leading-relaxed text-[#071F1B]/45">
                      Compatibility, final contents and AED pricing will be
                      confirmed before an order is placed.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const personalizationTileColors = [
  { name: "Ruby", hex: "#891A1A" },
  { name: "Emerald", hex: "#0E5B43" },
  { name: "Ivory Pearl", hex: "#E9DFC9" },
  { name: "Rose Pearl", hex: "#CFA8A1" },
  { name: "Sapphire", hex: "#294B73" },
] as const;

const personalizationLetterColors = [
  { name: "Ivory", hex: "#FFF9EC" },
  { name: "Gold", hex: "#D4AF6A" },
  { name: "Ruby", hex: "#891A1A" },
  { name: "Emerald", hex: "#0E5B43" },
  { name: "Sapphire", hex: "#294B73" },
  { name: "Black", hex: "#111111" },
] as const;

const personalizationFonts = [
  { name: "Classic", className: "font-serif font-bold" },
  { name: "Modern", className: "font-sans font-semibold tracking-wide" },
  { name: "Script", className: "font-serif italic" },
  { name: "Monogram", className: "font-serif font-bold tracking-[0.16em]" },
] as const;

const personalizationSymbols = [
  { name: "None", value: "" },
  { name: "Crown", value: "♛" },
  { name: "Flower", value: "✿" },
  { name: "Heart", value: "♥" },
  { name: "Star", value: "★" },
  { name: "Sparkle", value: "✦" },
  { name: "Moon", value: "☾" },
  { name: "Double happiness", value: "囍" },
  { name: "Border", value: "border" },
] as const;

function PersonalizeSetStudio() {
  const [initials, setInitials] = useState("MS");
  const [tileColor, setTileColor] = useState<(typeof personalizationTileColors)[number]>(
    personalizationTileColors[0],
  );
  const [letterColor, setLetterColor] = useState<
    (typeof personalizationLetterColors)[number]
  >(personalizationLetterColors[1]);
  const [font, setFont] = useState<(typeof personalizationFonts)[number]>(
    personalizationFonts[0],
  );
  const [initialSize, setInitialSize] = useState(68);
  const [symbol, setSymbol] = useState<(typeof personalizationSymbols)[number]>(
    personalizationSymbols[5],
  );

  const displayedInitials = initials.trim().toUpperCase() || "MS";
  const hasBorder = symbol.value === "border";

  return (
    <section
      id="personalize-your-set"
      className="border-b border-[#D4AF6A]/25 bg-[#EDE6D8] px-4 py-16 sm:px-6 sm:py-24 lg:py-5"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#891A1A]">
            Personal design studio
          </p>
          <h2 className="mt-3 font-serif text-4xl font-bold text-[#071F1B] sm:text-5xl lg:text-4xl">
            Personalize your set
          </h2>
          <p className="mt-4 leading-relaxed text-[#071F1B]/60 lg:mt-2 lg:text-sm">
            Explore initials, colours, lettering and symbols with a live design
            preview. Your preview is a guide; final artwork, placement and
            availability will be confirmed with you.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:mt-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          <div className="order-2 overflow-hidden rounded-[1.5rem] border border-[#D4AF6A]/30 bg-[#FFFDF9] p-5 sm:p-7 lg:order-1 lg:p-5">
            <div className="lg:grid lg:grid-cols-2 lg:gap-x-6 lg:gap-y-4">
            <div>
              <label
                htmlFor="personalization-initials"
                className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#071F1B]/60"
              >
                Your initials
              </label>
              <input
                id="personalization-initials"
                value={initials}
                maxLength={3}
                onChange={(event) =>
                  setInitials(
                    event.target.value.replace(/[^a-zA-Z]/g, "").slice(0, 3),
                  )
                }
                placeholder="MS"
                className="mt-2 h-12 w-full rounded-xl border border-[#D4AF6A]/40 bg-white px-4 font-serif text-xl font-bold uppercase outline-none transition-colors placeholder:text-[#071F1B]/25 focus:border-[#891A1A] lg:h-10"
              />
              <p className="mt-1.5 text-[11px] text-[#071F1B]/40">
                Up to three letters
              </p>
            </div>

            <fieldset className="mt-6 lg:mt-0">
              <legend className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#071F1B]/60">
                Tile colour
              </legend>
              <div className="mt-3 flex flex-wrap gap-3">
                {personalizationTileColors.map((color) => (
                  <button
                    type="button"
                    key={color.name}
                    onClick={() => setTileColor(color)}
                    className={`group rounded-full p-1.5 transition-shadow ${
                      tileColor.name === color.name
                        ? "ring-2 ring-[#891A1A] ring-offset-2 ring-offset-[#FFFDF9]"
                        : ""
                    }`}
                    aria-label={`${color.name} tile`}
                    aria-pressed={tileColor.name === color.name}
                  >
                    <span
                      className="block h-8 w-8 rounded-full border border-black/10 shadow-inner lg:h-7 lg:w-7"
                      style={{ backgroundColor: color.hex }}
                    />
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs font-semibold text-[#071F1B]/55">
                {tileColor.name}
              </p>
            </fieldset>

            <fieldset className="mt-6 lg:mt-0">
              <legend className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#071F1B]/60">
                Lettering style
              </legend>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2">
                {personalizationFonts.map((option) => (
                  <button
                    type="button"
                    key={option.name}
                    onClick={() => setFont(option)}
                    aria-pressed={font.name === option.name}
                    className={`h-10 rounded-full border px-3 text-sm transition-colors lg:h-9 ${option.className} ${
                      font.name === option.name
                        ? "border-[#0E5B43] bg-[#0E5B43] text-white"
                        : "border-[#D4AF6A]/35 bg-white hover:border-[#891A1A]/45"
                    }`}
                  >
                    {option.name}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-6 lg:mt-0">
              <legend className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#071F1B]/60">
                Lettering colour
              </legend>
              <div className="mt-3 flex flex-wrap gap-3">
                {personalizationLetterColors.map((color) => (
                  <button
                    type="button"
                    key={color.name}
                    onClick={() => setLetterColor(color)}
                    className={`rounded-full p-1.5 ${
                      letterColor.name === color.name
                        ? "ring-2 ring-[#891A1A] ring-offset-2 ring-offset-[#FFFDF9]"
                        : ""
                    }`}
                    aria-label={`${color.name} lettering`}
                    aria-pressed={letterColor.name === color.name}
                  >
                    <span
                      className="block h-8 w-8 rounded-full border border-black/15 lg:h-7 lg:w-7"
                      style={{ backgroundColor: color.hex }}
                    />
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs font-semibold text-[#071F1B]/55">
                {letterColor.name}
              </p>
            </fieldset>

            <fieldset className="mt-6 lg:mt-0">
              <div className="flex items-center justify-between">
                <legend className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#071F1B]/60">
                  Initial size
                </legend>
                <span className="text-xs font-semibold text-[#071F1B]/50">
                  {initialSize < 60
                    ? "Small"
                    : initialSize < 76
                      ? "Medium"
                      : "Large"}
                </span>
              </div>
              <input
                type="range"
                min="48"
                max="88"
                value={initialSize}
                onChange={(event) => setInitialSize(Number(event.target.value))}
                className="mt-3 w-full accent-[#0E5B43]"
                aria-label="Initial size"
              />
            </fieldset>

            <fieldset className="mt-6 lg:col-span-2 lg:mt-0">
              <legend className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#071F1B]/60">
                Add a symbol
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {personalizationSymbols.map((option) => (
                  <button
                    type="button"
                    key={option.name}
                    onClick={() => setSymbol(option)}
                    aria-pressed={symbol.name === option.name}
                    className={`rounded-full border px-3 py-2 text-xs font-semibold transition-colors ${
                      symbol.name === option.name
                        ? "border-[#0E5B43] bg-[#0E5B43] text-white"
                        : "border-[#D4AF6A]/35 bg-white hover:border-[#891A1A]/45"
                    }`}
                  >
                    {option.value && option.value !== "border"
                      ? `${option.value} `
                      : ""}
                    {option.name}
                  </button>
                ))}
              </div>
            </fieldset>
            </div>
          </div>

          <div className="order-1 lg:sticky lg:top-24 lg:order-2">
            <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-[1.75rem] bg-[#071F1B] p-8 sm:min-h-[580px] sm:p-12 lg:h-[430px] lg:min-h-0 lg:p-8">
              <img
                src="/game-american.jpg"
                alt=""
                className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-[2px]"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#071F1B]/25 to-[#071F1B]/75" />

              <div
                className="relative flex aspect-[3/4] w-[58%] max-w-[310px] items-center justify-center rounded-[2rem] border border-white/20 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.38),inset_0_0_30px_rgba(255,255,255,0.16)] transition-colors duration-300 lg:w-[42%] lg:max-w-[220px]"
                style={{ backgroundColor: tileColor.hex }}
              >
                {hasBorder && (
                  <span
                    className="absolute inset-5 rounded-[1.4rem] border-[3px]"
                    style={{ borderColor: letterColor.hex }}
                  />
                )}
                <div
                  className={`relative flex flex-col items-center justify-center text-center ${font.className}`}
                  style={{ color: letterColor.hex }}
                >
                  {symbol.value && !hasBorder && (
                    <span className="mb-2 text-4xl leading-none sm:text-5xl">
                      {symbol.value}
                    </span>
                  )}
                  <span
                    className="leading-none transition-all duration-200"
                    style={{ fontSize: `${initialSize}px` }}
                  >
                    {displayedInitials}
                  </span>
                </div>
              </div>

              <div className="absolute inset-x-0 bottom-0 flex flex-col items-stretch gap-3 bg-gradient-to-t from-[#041B16] to-transparent px-6 pb-6 pt-16 text-white sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:pb-8 lg:items-center lg:pb-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4AF6A]">
                    Live design preview
                  </p>
                  <p className="mt-1 text-xs text-white/60">
                    {tileColor.name} · {font.name} · {letterColor.name}
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#891A1A] px-5 text-xs font-bold text-white transition-colors hover:bg-[#A32020]"
                >
                  Enquire about this design <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [activeCollection, setActiveCollection] = useState("All");
  const [activeSetType, setActiveSetType] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = shopProducts.filter(
      (product) =>
        (activeCategory === "All" || product.category === activeCategory) &&
        (activeCollection === "All" ||
          product.collection === activeCollection) &&
        (activeSetType === "All" || product.setType === activeSetType) &&
        (!query ||
          `${product.name} ${product.category} ${product.collection ?? ""} ${
            product.setType ?? ""
          }`
            .toLowerCase()
            .includes(query)),
    );

    if (sort === "name-asc") {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sort === "name-desc") {
      return [...filtered].sort((a, b) => b.name.localeCompare(a.name));
    }
    return filtered;
  }, [activeCategory, activeCollection, activeSetType, search, sort]);

  const filterCount = [
    activeCollection !== "All",
    activeSetType !== "All",
  ].filter(Boolean).length;
  const showCollectionFilter = [
    "All",
    "Tiles",
    "Racks",
    "Rulers",
  ].includes(activeCategory);
  const showSetTypeFilter =
    activeCategory === "All" || activeCategory === "Tiles";

  function chooseCategory(category: CategoryFilter) {
    setActiveCategory(category);
    setActiveCollection("All");
    setActiveSetType("All");
    scrollToCatalogue();
  }

  function chooseCollection(collection: string) {
    setActiveCategory("Tiles");
    setActiveCollection(collection);
    setActiveSetType("All");
    scrollToCatalogue();
  }

  function chooseSetType(setType: string) {
    setActiveCategory("Tiles");
    setActiveCollection("All");
    setActiveSetType(setType);
    scrollToCatalogue();
  }

  function clearFilters() {
    setActiveCategory("All");
    setActiveCollection("All");
    setActiveSetType("All");
    setSearch("");
  }

  const categoryTitle =
    activeCategory === "All" ? "Shop all products" : activeCategory;

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#071F1B]">
      <SiteHeader transparentOnScroll />

      <main>
        <section className="relative isolate h-[100svh] min-h-[620px] overflow-hidden bg-[#05241d] text-white">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/Mahjong Shop page banner bg.webp"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center"
          >
            <source src="/shop-banner-clean.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[#041B16]/16" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#031914]/64 via-[#05261F]/53 to-[#05261F]/7" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041B16]/36 via-transparent to-[#041B16]/16" />

          <div className="relative mx-auto flex h-full max-w-7xl items-center px-6 pb-10 pt-28 sm:px-8 lg:px-10 lg:pt-32">
            <div className="max-w-xl lg:max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#D4AF6A]">
                Mahjong Success Shop
              </p>
              <h1 className="mt-5 font-serif text-5xl font-bold leading-[0.96] text-[#F4E7C7] sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
                Set the table your way.
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">
                Explore Mahjong tiles and thoughtful table pieces, organised
                by product, collection and the way you play.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => chooseCategory("All")}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#891A1A] px-7 text-sm font-bold text-white transition-colors hover:bg-[#A32020]"
                >
                  Shop all products
                </button>
                <button
                  onClick={() =>
                    document
                      .getElementById("shop-categories")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="inline-flex h-12 items-center justify-center rounded-full border border-[#E6CFA0]/50 bg-[#071F1B]/15 px-7 text-sm font-bold text-[#F4E7C7] backdrop-blur-sm transition-colors hover:bg-white/10"
                >
                  Browse categories
                </button>
              </div>
            </div>
          </div>
        </section>

        <section
          id="shop-categories"
          className="scroll-mt-28 px-4 py-14 sm:px-6 sm:py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#891A1A]">
                  Start here
                </p>
                <h2 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
                  Shop by category
                </h2>
              </div>
              <button
                onClick={() => chooseCategory("All")}
                className="inline-flex w-fit items-center gap-2 text-sm font-bold text-[#891A1A] hover:underline"
              >
                Shop all <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-5">
              {categories.map((category) => (
                <button
                  key={category.name}
                  onClick={() => chooseCategory(category.name)}
                  className="group relative isolate aspect-[4/5] overflow-hidden rounded-[1.4rem] text-left sm:aspect-[5/4]"
                >
                  <img
                    src={category.image}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#071F1B]/95 via-[#071F1B]/18 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6">
                    <span className="flex items-end justify-between gap-3">
                      <span>
                        <span className="block font-serif text-xl font-bold text-[#FFF9EC] sm:text-2xl">
                          {category.shortName}
                        </span>
                        <span className="mt-1 hidden text-xs leading-relaxed text-white/65 sm:block">
                          {category.description}
                        </span>
                      </span>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/12 backdrop-blur-sm transition-transform group-hover:translate-x-1">
                        <ChevronRight className="h-4 w-4" />
                      </span>
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section
          id="new-arrivals"
          className="border-y border-[#D4AF6A]/25 bg-[#EDE6D8] px-4 py-16 sm:px-6 sm:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#891A1A]">
                  Just in
                </p>
                <h2 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
                  New arrivals
                </h2>
                <p className="mt-3 leading-relaxed text-[#071F1B]/60">
                  Discover the latest additions to the Mahjong Success table.
                </p>
              </div>
              <button
                onClick={() => chooseCategory("All")}
                className="w-fit border-b border-[#891A1A] pb-1 text-sm font-bold text-[#891A1A]"
              >
                View all products
              </button>
            </div>

            <div className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 lg:grid-cols-4">
              {newArrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        <CustomSetBuilder />

        <PersonalizeSetStudio />

        <section className="border-y border-[#D4AF6A]/22 bg-[#FFFDF9] px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#891A1A]">
                Tile sets
              </p>
              <h2 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
                Find the right set
              </h2>
              <p className="mt-3 leading-relaxed text-[#071F1B]/60">
                Browse by finish or go directly to the Mahjong style you play.
              </p>
            </div>

            <div className="mt-9 grid gap-8 lg:grid-cols-[1fr_1.08fr] lg:gap-10">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-sm font-bold uppercase tracking-[0.16em]">
                    By collection
                  </h3>
                  <span className="text-xs text-[#071F1B]/45">2 collections</span>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {collections.map((collection) => (
                    <button
                      key={collection.name}
                      onClick={() => chooseCollection(collection.name)}
                      className="group text-left"
                    >
                      <span className="relative block aspect-[4/3] overflow-hidden rounded-[1.25rem]">
                        <img
                          src={collection.image}
                          alt=""
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </span>
                      <span className="mt-3 block font-serif text-lg font-bold sm:text-xl">
                        {collection.name}
                      </span>
                      <span className="mt-1 hidden text-xs leading-relaxed text-[#071F1B]/55 sm:block">
                        {collection.description}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-sm font-bold uppercase tracking-[0.16em]">
                    By Mahjong type
                  </h3>
                  <span className="text-xs text-[#071F1B]/45">4 options</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {setTypes.map((type) => (
                    <button
                      key={type.name}
                      onClick={() => chooseSetType(type.name)}
                      className="group flex min-h-24 items-center gap-3 rounded-[1.15rem] border border-[#D4AF6A]/30 bg-[#F8F5EF] p-3 text-left transition-colors hover:border-[#891A1A]/45 sm:p-4"
                    >
                      <span className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#E9E3D8]">
                        <img
                          src={type.image}
                          alt=""
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-serif text-sm font-bold leading-tight sm:text-base">
                          {type.label}
                        </span>
                        <span className="mt-1 hidden items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#891A1A] sm:flex">
                          Browse <ChevronRight className="h-3 w-3" />
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="shop-catalogue"
          className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <nav
              aria-label="Shop categories"
              className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] max-sm:hidden sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
            >
              {(["All", ...categories.map((category) => category.name)] as CategoryFilter[]).map(
                (category) => (
                  <button
                    key={category}
                    onClick={() => {
                      setActiveCategory(category);
                      setActiveCollection("All");
                      setActiveSetType("All");
                    }}
                    className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-bold transition-colors sm:text-sm ${
                      activeCategory === category
                        ? "bg-[#071F1B] text-[#F4E7C7]"
                        : "border border-[#D4AF6A]/30 bg-[#FFFDF9] text-[#071F1B]/68 hover:border-[#891A1A]/40"
                    }`}
                  >
                    {category === "All" ? "Shop all" : category}
                  </button>
                ),
              )}
            </nav>

            <div className="flex flex-col gap-6 border-b border-[#D4AF6A]/25 pb-7 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-[#071F1B]/50">
                  {visibleProducts.length}{" "}
                  {visibleProducts.length === 1 ? "product" : "products"}
                </p>
                <h2 className="mt-1 font-serif text-4xl font-bold sm:text-5xl">
                  {categoryTitle}
                </h2>
                {(activeCollection !== "All" || activeSetType !== "All") && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeCollection !== "All" && (
                      <button
                        onClick={() => setActiveCollection("All")}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#891A1A]/8 px-3 py-1.5 text-xs font-semibold text-[#891A1A]"
                      >
                        {activeCollection} <X className="h-3 w-3" />
                      </button>
                    )}
                    {activeSetType !== "All" && (
                      <button
                        onClick={() => setActiveSetType("All")}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#891A1A]/8 px-3 py-1.5 text-xs font-semibold text-[#891A1A]"
                      >
                        {activeSetType} <X className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setMobileFiltersOpen((open) => !open)}
                  className="relative inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-[#D4AF6A]/35 bg-[#FFFDF9] px-4 text-sm font-bold sm:hidden"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filter
                  {filterCount > 0 && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#891A1A] px-1 text-[10px] text-white">
                      {filterCount}
                    </span>
                  )}
                </button>
                <label className="relative min-w-0 flex-1 sm:w-52">
                  <span className="sr-only">Sort products</span>
                  <select
                    value={sort}
                    onChange={(event) => setSort(event.target.value)}
                    className="h-11 w-full appearance-none rounded-full border border-[#D4AF6A]/35 bg-[#FFFDF9] pl-4 pr-10 text-sm font-semibold outline-none focus:border-[#891A1A]/55"
                  >
                    <option value="featured">Featured</option>
                    <option value="name-asc">Name: A–Z</option>
                    <option value="name-desc">Name: Z–A</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#071F1B]/50" />
                </label>
              </div>
            </div>

            {mobileFiltersOpen && (
              <div className="mt-4 rounded-2xl border border-[#D4AF6A]/30 bg-[#FFFDF9] p-4 sm:hidden">
                <div className="grid gap-3">
                  {showCollectionFilter && (
                    <label className="text-xs font-bold uppercase tracking-wider">
                      Collection
                      <select
                        value={activeCollection}
                        onChange={(event) =>
                          setActiveCollection(event.target.value)
                        }
                        className="mt-2 h-11 w-full rounded-xl border border-[#D4AF6A]/35 bg-white px-3 text-sm font-normal normal-case tracking-normal"
                      >
                        <option>All</option>
                        <option>Gemstone Collection</option>
                        <option>Pearl Collection</option>
                      </select>
                    </label>
                  )}
                  {showSetTypeFilter && (
                    <label className="text-xs font-bold uppercase tracking-wider">
                      Mahjong type
                      <select
                        value={activeSetType}
                        onChange={(event) => setActiveSetType(event.target.value)}
                        className="mt-2 h-11 w-full rounded-xl border border-[#D4AF6A]/35 bg-white px-3 text-sm font-normal normal-case tracking-normal"
                      >
                        <option>All</option>
                        {setTypes.map((type) => (
                          <option key={type.name}>{type.name}</option>
                        ))}
                      </select>
                    </label>
                  )}
                </div>
              </div>
            )}

            <div className="mt-8 grid gap-10 lg:grid-cols-[220px_1fr]">
              <aside className="hidden lg:block">
                <div className="sticky top-28 space-y-7">
                  <label className="block">
                    <span className="text-xs font-bold uppercase tracking-[0.15em]">
                      Search
                    </span>
                    <span className="mt-3 flex h-11 items-center gap-2 rounded-full border border-[#D4AF6A]/35 bg-[#FFFDF9] px-4">
                      <Search className="h-4 w-4 text-[#071F1B]/40" />
                      <input
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search products"
                        className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#071F1B]/35"
                      />
                    </span>
                  </label>

                  {showCollectionFilter && (
                    <fieldset>
                      <legend className="text-xs font-bold uppercase tracking-[0.15em]">
                        Collection
                      </legend>
                      <div className="mt-3 space-y-2.5">
                        {["All", "Gemstone Collection", "Pearl Collection"].map(
                          (collection) => (
                            <button
                              key={collection}
                              onClick={() => setActiveCollection(collection)}
                              className="flex w-full items-center justify-between text-left text-sm text-[#071F1B]/65 hover:text-[#891A1A]"
                            >
                              {collection === "All"
                                ? "All collections"
                                : collection}
                              <span
                                className={`flex h-4 w-4 items-center justify-center rounded border ${
                                  activeCollection === collection
                                    ? "border-[#891A1A] bg-[#891A1A] text-white"
                                    : "border-[#071F1B]/20"
                                }`}
                              >
                                {activeCollection === collection && (
                                  <Check className="h-3 w-3" />
                                )}
                              </span>
                            </button>
                          ),
                        )}
                      </div>
                    </fieldset>
                  )}

                  {showSetTypeFilter && (
                    <fieldset>
                      <legend className="text-xs font-bold uppercase tracking-[0.15em]">
                        Mahjong type
                      </legend>
                      <div className="mt-3 space-y-2.5">
                        {["All", ...setTypes.map((type) => type.name)].map(
                          (type) => (
                            <button
                              key={type}
                              onClick={() => setActiveSetType(type)}
                              className="flex w-full items-center justify-between gap-3 text-left text-sm text-[#071F1B]/65 hover:text-[#891A1A]"
                            >
                              <span>
                                {type === "All" ? "All set types" : type}
                              </span>
                              <span
                                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                  activeSetType === type
                                    ? "border-[#891A1A] bg-[#891A1A] text-white"
                                    : "border-[#071F1B]/20"
                                }`}
                              >
                                {activeSetType === type && (
                                  <Check className="h-3 w-3" />
                                )}
                              </span>
                            </button>
                          ),
                        )}
                      </div>
                    </fieldset>
                  )}

                  {(filterCount > 0 || search) && (
                    <button
                      onClick={clearFilters}
                      className="text-xs font-bold uppercase tracking-wider text-[#891A1A] hover:underline"
                    >
                      Clear all filters
                    </button>
                  )}
                </div>
              </aside>

              <div className="min-w-0">
                <label className="mb-6 flex h-12 items-center gap-3 rounded-full border border-[#D4AF6A]/35 bg-[#FFFDF9] px-5 lg:hidden">
                  <Search className="h-4 w-4 text-[#071F1B]/40" />
                  <span className="sr-only">Search products</span>
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search products"
                    className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#071F1B]/35"
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      aria-label="Clear search"
                    >
                      <X className="h-4 w-4 text-[#071F1B]/45" />
                    </button>
                  )}
                </label>

                {visibleProducts.length > 0 ? (
                  <div className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 lg:grid-cols-3">
                    {visibleProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-3xl border border-dashed border-[#D4AF6A]/55 bg-[#FFFDF9] px-6 py-20 text-center">
                    <Search className="mx-auto h-7 w-7 text-[#891A1A]/45" />
                    <h3 className="mt-4 font-serif text-2xl font-bold">
                      No products found
                    </h3>
                    <p className="mt-2 text-sm text-[#071F1B]/55">
                      Try another search or clear your filters.
                    </p>
                    <button
                      onClick={clearFilters}
                      className="mt-5 rounded-full bg-[#891A1A] px-5 py-2.5 text-sm font-bold text-white"
                    >
                      View all products
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
