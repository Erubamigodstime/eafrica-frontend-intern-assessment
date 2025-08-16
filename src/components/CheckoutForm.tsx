"use client";

import { useRouter } from "next/navigation";
import { useState, useRef } from "react";
import Image from "next/image";

export default function CheckoutForm() {
  const router = useRouter();
  const cvcRef = useRef<HTMLInputElement | null>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    country: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });

  const [cardType, setCardType] = useState<string>("");

  // detect card type by prefix
  const detectCardType = (number: string) => {
    const digits = number.replace(/\s+/g, "");
    if (/^4/.test(digits)) return "visa";
    if (/^5[1-5]/.test(digits)) return "mastercard";
    if (/^3[47]/.test(digits)) return "amex";
    if (/^6(?:011|5)/.test(digits)) return "discover";
    return "";
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === "cardNumber") {
      let digits = value.replace(/\D/g, "");
      if (digits.length > 16) digits = digits.slice(0, 16);

      const formatted = digits.replace(/(.{4})/g, "$1 ").trim();
      setFormData({ ...formData, cardNumber: formatted });

      setCardType(detectCardType(digits));
      return;
    }

    if (name === "expiry") {
      let digits = value.replace(/\D/g, "");
      if (digits.length > 4) digits = digits.slice(0, 4);

      let month = digits.slice(0, 2);
      let year = digits.slice(2);

      if (month.length === 2) {
        let monthNum = parseInt(month, 10);
        if (monthNum < 1) month = "01";
        if (monthNum > 12) month = "12";
      }

      let formatted = month;
      if (year.length) formatted += "/" + year;

      setFormData({ ...formData, expiry: formatted });

      if (formatted.length === 5) {
        cvcRef.current?.focus();
      }
      return;
    }

    if (name === "cvc") {
      if (/^\d{0,3}$/.test(value)) {
        setFormData({ ...formData, cvc: value });
      }
      return;
    }

    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const orderNumber = Math.floor(Math.random() * 1000000);
    router.push(
      `/order-confirmation?orderNumber=${orderNumber}&name=${formData.fullName}`
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Billing & Shipping */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Billing & Shipping</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full rounded-md bg-zinc-800 px-4 py-3 text-sm focus:ring-2 focus:ring-white outline-none"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full rounded-md bg-zinc-800 px-4 py-3 text-sm focus:ring-2 focus:ring-white outline-none"
            required
          />
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            className="w-full rounded-md bg-zinc-800 px-4 py-3 text-sm focus:ring-2 focus:ring-white outline-none md:col-span-2"
            required
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            className="w-full rounded-md bg-zinc-800 px-4 py-3 text-sm focus:ring-2 focus:ring-white outline-none"
            required
          />
          <input
            type="text"
            name="country"
            placeholder="Country"
            value={formData.country}
            onChange={handleChange}
            className="w-full rounded-md bg-zinc-800 px-4 py-3 text-sm focus:ring-2 focus:ring-white outline-none"
            required
          />
        </div>
      </div>

      {/* Payment Information */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Payment Information</h3>
        <div className="flex flex-col gap-4">
          <div className="relative md:col-span-3">
            <input
              type="text"
              name="cardNumber"
              placeholder="Card Number"
              value={formData.cardNumber}
              onChange={handleChange}
              maxLength={19}
              className="w-full rounded-md bg-zinc-800 px-4 py-3 pr-12 text-sm focus:ring-2 focus:ring-white outline-none"
              required
            />
            {cardType && (
              <span className="absolute right-3 top-1/2 -translate-y-1/2">
                {cardType === "visa" && (
                  <Image
                    src="/visa.png"
                    alt="Visa"
                    width={40}
                    height={24}
                  />
                )}
                {cardType === "mastercard" && (
                  <Image
                    src="/mastercard.png"
                    alt="MasterCard"
                    width={40}
                    height={24}
                  />
                )}

              </span>
            )}
          </div>

          <div className="flex gap-3 md:max-w-sm">
            <input
              type="text"
              name="expiry"
              placeholder="MM/YY"
              value={formData.expiry}
              onChange={handleChange}
              maxLength={5}
              className="w-full rounded-md bg-zinc-800 px-4 py-3 text-sm focus:ring-2 focus:ring-white outline-none"
              required
            />
            <input
              ref={cvcRef}
              type="text"
              name="cvc"
              placeholder="CVC"
              value={formData.cvc}
              onChange={handleChange}
              maxLength={3}
              className="w-full rounded-md bg-zinc-800 px-4 py-3 text-sm focus:ring-2 focus:ring-white outline-none"
              required
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-white text-black font-semibold py-3 px-6 rounded-xl hover:bg-gray-100 transition-colors"
      >
        Place Order
      </button>
    </form>
  );
}
