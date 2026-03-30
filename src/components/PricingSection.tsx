"use client";

import { useState } from "react";
import Script from "next/script";

export default function PricingSection() {
  const [loadingKey, setLoadingKey] = useState<string | null>(null);

  const handlePayment = async (amount: number, planName: string, btnKey: string) => {
    setLoadingKey(btnKey);
    try {
      const response = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Ensure amount is passed directly (Math.round to avoid floating point issues later)
        body: JSON.stringify({ amount: Math.round(amount) }), 
      });

      if (!response.ok) {
        throw new Error("Failed to create Razorpay Order");
      }

      const orderData = await response.json();

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_SDiRFPP28IeoVs",
        amount: orderData.amount, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
        currency: orderData.currency,
        name: "Brain Tuner by Roots",
        description: `Payment for ${planName}`,
        order_id: orderData.id,
        handler: function (response: any) {
          alert(`Payment Successful!\nPayment ID: ${response.razorpay_payment_id}`);
          // Verify signature logic usually goes here via backend API
        },
        prefill: {
          name: "Test User",
          email: "test.user@example.com",
          contact: "9999999999",
        },
        theme: {
          color: "#35618E", // Primary color
        },
      };

      // @ts-ignore
      const rzp1 = new window.Razorpay(options);

      rzp1.on("payment.failed", function (response: any) {
        alert(`Payment Failed: ${response.error.description}`);
      });

      rzp1.open();
    } catch (error) {
      console.error(error);
      alert("Something went wrong while initiating the payment. Please try again.");
    } finally {
      setLoadingKey(null);
    }
  };

  return (
    <>
      <Script
        id="razorpay-checkout-js"
        src="https://checkout.razorpay.com/v1/checkout.js"
      />
      <section id="services" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto z-10 relative">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="font-headline text-3xl md:text-5xl text-primary mb-6">
              Choose Your Level of Clarity
            </h2>
            <p className="text-on-surface-variant">
              Tailored consulting packages designed for different stages of your
              academic journey.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-stretch pt-4">
            {/* Basic Call */}
            <div className="bg-surface-container-low p-10 rounded-xl flex flex-col border border-outline-variant/30 mt-8 mb-8 lg:mb-0 lg:-mr-4">
              <h3 className="font-headline text-2xl text-primary mb-2">Basic Call</h3>
              <p className="text-on-surface-variant mb-8 text-sm">
                Ideal for quick doubts and immediate post-2nd year path-finding.
              </p>
              <div className="text-4xl font-extrabold text-primary mb-8">₹2,499</div>
              <ul className="space-y-4 mb-12 flex-grow">
                <li className="flex items-center gap-3 text-sm text-on-surface">
                  <span className="material-symbols-outlined text-secondary text-xl">
                    check_circle
                  </span>
                  45-min Zoom Consultation
                </li>
                <li className="flex items-center gap-3 text-sm text-on-surface">
                  <span className="material-symbols-outlined text-secondary text-xl">
                    check_circle
                  </span>
                  Personality Fit Analysis
                </li>
                <li className="flex items-center gap-3 text-sm text-on-surface">
                  <span className="material-symbols-outlined text-secondary text-xl">
                    check_circle
                  </span>
                  Top 3 Recommended Colleges
                </li>
              </ul>
              <button
                onClick={() => handlePayment(2499, "Basic Call", "basic")}
                disabled={loadingKey === "basic"}
                className="w-full py-4 rounded-lg font-bold border-2 border-primary text-primary hover:bg-primary hover:text-on-primary transition-all disabled:opacity-75"
              >
                {loadingKey === "basic" ? "Processing..." : "Get Started"}
              </button>
            </div>

            {/* Advanced Planning */}
            <div className="bg-primary text-on-primary p-10 rounded-2xl flex flex-col relative scale-[1.02] shadow-2xl z-20">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-secondary text-on-secondary px-6 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                Best Value
              </div>
              <h3 className="font-headline text-3xl mb-2 mt-4">Advanced Planning</h3>
              <p className="text-primary-fixed-dim mb-8 text-sm">
                Comprehensive career architecture for high-performing students.
              </p>
              <div className="text-5xl font-extrabold mb-8 text-white">₹5,999</div>
              <ul className="space-y-5 mb-12 flex-grow">
                <li className="flex items-center gap-3 text-sm">
                  <span className="material-symbols-outlined text-secondary-fixed text-xl filled">
                    check_circle
                  </span>
                  2 x 60-min Deep Dive Sessions
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <span className="material-symbols-outlined text-secondary-fixed text-xl filled">
                    check_circle
                  </span>
                  Detailed 10-page Career Blueprint
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <span className="material-symbols-outlined text-secondary-fixed text-xl filled">
                    check_circle
                  </span>
                  Portfolio/CV Review Session
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <span className="material-symbols-outlined text-secondary-fixed text-xl filled">
                    check_circle
                  </span>
                  Direct Email Support (30 Days)
                </li>
              </ul>
              <button
                onClick={() => handlePayment(5999, "Advanced Planning", "advanced")}
                disabled={loadingKey === "advanced"}
                className="w-full py-4 rounded-xl font-bold text-lg bg-secondary text-on-secondary hover:brightness-110 transition-all shadow-lg shadow-black/20 disabled:opacity-75"
              >
                {loadingKey === "advanced" ? "Processing..." : "Secure This Plan"}
              </button>
            </div>

            {/* Mentorship */}
            <div className="bg-surface-container-low p-10 rounded-xl flex flex-col border border-outline-variant/30 mt-8 lg:-ml-4">
              <h3 className="font-headline text-2xl text-primary mb-2">Mentorship</h3>
              <p className="text-on-surface-variant mb-8 text-sm">
                Long-term handholding for final year students and aspirants.
              </p>
              <div className="text-4xl font-extrabold text-primary mb-8">₹14,999</div>
              <ul className="space-y-4 mb-12 flex-grow">
                <li className="flex items-center gap-3 text-sm text-on-surface">
                  <span className="material-symbols-outlined text-secondary text-xl">
                    check_circle
                  </span>
                  Monthly Mentorship Calls
                </li>
                <li className="flex items-center gap-3 text-sm text-on-surface">
                  <span className="material-symbols-outlined text-secondary text-xl">
                    check_circle
                  </span>
                  NATA/JEE Preparation Guide
                </li>
                <li className="flex items-center gap-3 text-sm text-on-surface">
                  <span className="material-symbols-outlined text-secondary text-xl">
                    check_circle
                  </span>
                  Professional Network Access
                </li>
              </ul>
              <button
                onClick={() => handlePayment(14999, "Mentorship", "mentorship")}
                disabled={loadingKey === "mentorship"}
                className="w-full py-4 rounded-lg font-bold border-2 border-primary text-primary hover:bg-primary hover:text-on-primary transition-all disabled:opacity-75"
              >
                {loadingKey === "mentorship" ? "Processing..." : "Contact Us"}
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
