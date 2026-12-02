"use client";
import React, { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { API_URL } from "@/lib/api";

function PaymentCallbackContent() {
  const [status, setStatus] = useState<"loading" | "success" | "failed">("loading");
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const ref = searchParams?.get("ref");

    if (!ref) {
      setStatus("failed");
      return;
    }

    fetch(`${API_URL}/booking/verify-payment?ref=${ref}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setStatus("success");
          setTimeout(() => {
            let dateStr = "";
            if (data.date) {
              dateStr = new Date(data.date).toLocaleDateString('en-GB', {
                weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
              });
            }
            const query = new URLSearchParams({
              orderId: String(data.bookingId),
              session: data.sessionName || "Session",
              game: data.gameName || "Mahjong",
              level: data.levelName || "",
              date: dateStr,
              slot: (data.startTime && data.endTime) ? `${data.startTime} - ${data.endTime}` : "",
              venue: data.venue || ""
            }).toString();
            router.push(`/booking-confirmed?${query}`);
          }, 3000);
        } else {
          setStatus("failed");
        }
      })
      .catch((err) => {
        console.error(err);
        setStatus("failed");
      });
  }, [router, searchParams]);

  return (
    <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-sm text-center">
      {status === "loading" && (
        <>
          <div className="w-16 h-16 border-4 border-[#891A1A] border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <h2 className="text-2xl font-bold font-serif mb-2">Verifying Payment...</h2>
          <p className="text-stone-500">Please wait while we confirm your payment.</p>
        </>
      )}
      
      {status === "success" && (
        <>
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold font-serif mb-2">Payment Successful!</h2>
          <p className="text-stone-500 mb-6">Your booking is confirmed. Redirecting you...</p>
        </>
      )}

      {status === "failed" && (
        <>
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold font-serif mb-2">Payment Failed</h2>
          <p className="text-stone-500 mb-6">We could not verify your payment. Please try again or contact support.</p>
          <button 
            onClick={() => router.push("/book-session")}
            className="bg-[#891A1A] text-white px-6 py-2 rounded-xl text-sm font-bold tracking-wider uppercase"
          >
            Try Again
          </button>
        </>
      )}
    </div>
  );
}

export default function PaymentCallback() {
  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900 font-sans selection:bg-[#891A1A] selection:text-white">
      <SiteHeader />
      <main className="flex-1 flex items-center justify-center pt-24 pb-12">
        <Suspense fallback={
          <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-sm text-center">
            <div className="w-16 h-16 border-4 border-[#891A1A] border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
            <h2 className="text-2xl font-bold font-serif mb-2">Loading...</h2>
          </div>
        }>
          <PaymentCallbackContent />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
