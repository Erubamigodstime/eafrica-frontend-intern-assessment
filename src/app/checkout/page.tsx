import CheckoutForm from "@/components/CheckoutForm";

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl bg-zinc-900 rounded-xl shadow-2xl p-8">
        <h2 className="text-2xl font-bold mb-6">Checkout</h2>
        <CheckoutForm />
      </div>
    </div>
  );
}
