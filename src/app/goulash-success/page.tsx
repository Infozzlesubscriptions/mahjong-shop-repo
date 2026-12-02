"use client";
import React from "react";

import { CheckCircle, Calendar, Clock, User, Mail, BookOpen, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

function getParam(key: string): string {
  if (typeof window === "undefined") return "";
  return (typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams()).get(key) ?? "";
}

export default function GoulashSuccess() {
  
  

  const levelNum   = getParam("level");
  const levelName  = getParam("levelName");
  const session    = getParam("session");
  const date       = getParam("date");
  const time       = getParam("time");
  const price      = getParam("price") || "AED 108";
  const firstName  = getParam("firstName");
  const email      = getParam("email");

  const confirmationRef = `GMS-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF]">
      <SiteHeader />
      <main className="flex-1 pt-24 pb-20">

        {/* Success header — dark */}
        <div className="on-dark px-6 py-12">
          <div className="container mx-auto max-w-2xl">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-5">
                <CheckCircle className="w-10 h-10 text-secondary" />
              </div>
              <h1 className="font-serif text-3xl md:text-4xl font-bold mb-3">Booking Confirmed!</h1>
              <p className="text-muted-foreground text-lg">
                {firstName ? `Thank you, ${firstName}. ` : ""}Your International Goulash session is booked.
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Confirmation ref: <span className="font-mono font-semibold text-foreground">{confirmationRef}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Content — light */}
        <div className="px-6 pt-10">
          <div className="container mx-auto max-w-2xl">
            <div className="space-y-5">

            {/* Session details */}
            <div className="bg-white border border-border/60 rounded-3xl p-6 md:p-8">
              <h2 className="font-serif text-lg font-bold border-b border-border/40 pb-4 mb-5">Session Details</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="font-serif text-primary font-bold">中</span>
                  </div>
                  <div>
                    <p className="font-semibold">International Goulash</p>
                    <p className="text-sm text-muted-foreground">
                      Level {levelNum}{levelName ? ` – ${levelName}` : ""}
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-border/40">
                  {[
                    { icon: Calendar, label: "Date",    value: date    || "—" },
                    { icon: Clock,    label: "Time",    value: time    || "—" },
                    { icon: User,     label: "Session", value: session ? session.charAt(0).toUpperCase() + session.slice(1) : "—" },
                    { icon: Mail,     label: "Email",   value: email   || "—" },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-muted/60 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">{label}</p>
                        <p className="font-medium text-sm">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border/40">
                  <span className="text-sm text-muted-foreground">Amount Paid</span>
                  <span className="font-serif font-bold text-lg text-secondary">{price}</span>
                </div>
              </div>
            </div>

            {/* Next steps */}
            <div className="bg-white border border-border/60 rounded-3xl p-6 md:p-8">
              <h2 className="font-serif text-lg font-bold border-b border-border/40 pb-4 mb-5">What Happens Next</h2>
              <div className="space-y-4">
                {[
                  {
                    num: "1",
                    title: "Confirmation Email",
                    body: "A booking confirmation has been sent to your email address with all session details.",
                  },
                  {
                    num: "2",
                    title: "Login Credentials",
                    body: "Your Mahjong Success dashboard credentials will be emailed within 24 hours of booking.",
                  },
                  {
                    num: "3",
                    title: "Session Materials",
                    body: "Course materials and preparation notes will be available in your dashboard before the session.",
                  },
                  {
                    num: "4",
                    title: "Your Session",
                    body: date ? `See you on ${date} at ${time}. Please arrive 5 minutes early.` : "Arrive 5 minutes before your scheduled session time.",
                  },
                ].map(({ num, title, body }) => (
                  <div key={num} className="flex gap-4">
                    <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold shrink-0 mt-0.5">
                      {num}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{title}</p>
                      <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed">{body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Credentials notice */}
            <div className="flex items-start gap-3 bg-secondary/5 border border-secondary/20 rounded-2xl px-5 py-4 text-sm">
              <BookOpen className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-secondary">Login Credentials Notice</p>
                <p className="text-muted-foreground mt-1 leading-relaxed">
                  Your Mahjong Success account will be created automatically. Login credentials — username and temporary password — will be sent to <span className="font-medium text-foreground">{email || "your email address"}</span> within 24 hours.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                href={"/login"}
                className="flex-1 bg-[#891A1A] hover:bg-[#6E1515] text-white rounded-2xl h-11 font-semibold text-sm"
              >
                Go to Dashboard
              </Button>
              <Button
                variant="outline"
                href={"/"}
                className="flex-1 rounded-2xl h-11 text-sm border-border"
              >
                Return to Home
              </Button>
            </div>

            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

