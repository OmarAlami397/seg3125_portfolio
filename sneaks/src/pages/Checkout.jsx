import { useState } from "react";
import {
  Link,
  Navigate,
  useNavigate,
} from "react-router";
import CheckoutProgress from "../components/CheckoutProgress";
import { formatCurrency } from "../components/ProductCard";
import { useShop } from "../context/ShopContext";

const inputClass =
  "mt-2 w-full rounded-2xl border border-purple-200 bg-white px-4 py-3 text-slate-800";

function FieldError({ message }) {
  return message ? (
    <p
      className="mt-1 text-sm font-bold text-red-700"
      role="alert"
    >
      {message}
    </p>
  ) : null;
}

export default function Checkout() {
  const {
    cartItems,
    subtotal,
    shipping,
    tax,
    total,
    clearCart,
  } = useShop();

  const navigate = useNavigate();

  const [step, setStep] = useState(2);
  const [isCompletingOrder, setIsCompletingOrder] =
    useState(false);

  const [infoErrors, setInfoErrors] = useState({});
  const [paymentErrors, setPaymentErrors] =
    useState({});

  const [information, setInformation] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    province: "Ontario",
    postalCode: "",
  });

  const [payment, setPayment] = useState({
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  if (!cartItems.length && !isCompletingOrder) {
    return <Navigate to="/cart" replace />;
  }

  function updateInformation(event) {
    const { name, value } = event.target;

    setInformation((current) => ({
      ...current,
      [name]: value,
    }));

    setInfoErrors((current) => ({
      ...current,
      [name]: "",
    }));
  }

  function updatePayment(event) {
    const { name, value } = event.target;

    setPayment((current) => ({
      ...current,
      [name]: value,
    }));

    setPaymentErrors((current) => ({
      ...current,
      [name]: "",
    }));
  }

  function validateInformation() {
    const errors = {};

    Object.entries(information).forEach(
      ([key, value]) => {
        if (!String(value).trim()) {
          errors[key] = "This field is required.";
        }
      },
    );

    setInfoErrors(errors);

    return Object.keys(errors).length === 0;
  }

  function validatePayment() {
    const errors = {};

    Object.entries(payment).forEach(
      ([key, value]) => {
        if (!String(value).trim()) {
          errors[key] = "This field is required.";
        }
      },
    );

    setPaymentErrors(errors);

    return Object.keys(errors).length === 0;
  }

  function handleInformationSubmit(event) {
    event.preventDefault();

    if (validateInformation()) {
      setStep(3);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }

  function placeOrder(event) {
    event.preventDefault();

    if (!validatePayment()) {
      return;
    }

    const orderNumber = `SNK-${Math.floor(
      100000 + Math.random() * 900000,
    )}`;

    const completedTotal = total;

    setIsCompletingOrder(true);

    navigate("/confirmation", {
      state: {
        orderNumber,
        email: information.email,
        total: completedTotal,
      },
      replace: true,
    });

    window.setTimeout(() => {
      clearCart();
    }, 0);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <CheckoutProgress currentStep={step} />

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <section className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm sm:p-8">
          {step === 2 ? (
            <form
              onSubmit={handleInformationSubmit}
              noValidate
            >
              <p className="font-black uppercase tracking-wider text-purple-700">
                Step 2 of 4
              </p>

              <h1 className="mt-2 text-3xl font-black text-purple-950">
                Shipping information
              </h1>

              <p className="mt-3 text-slate-600">
                Fields marked with an asterisk are
                required.
              </p>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <label className="font-bold text-slate-700">
                  First name *

                  <input
                    className={inputClass}
                    name="firstName"
                    value={information.firstName}
                    onChange={updateInformation}
                    autoComplete="given-name"
                  />

                  <FieldError
                    message={infoErrors.firstName}
                  />
                </label>

                <label className="font-bold text-slate-700">
                  Last name *

                  <input
                    className={inputClass}
                    name="lastName"
                    value={information.lastName}
                    onChange={updateInformation}
                    autoComplete="family-name"
                  />

                  <FieldError
                    message={infoErrors.lastName}
                  />
                </label>

                <label className="font-bold text-slate-700 sm:col-span-2">
                  Email address *

                  <input
                    className={inputClass}
                    type="email"
                    name="email"
                    value={information.email}
                    onChange={updateInformation}
                    autoComplete="email"
                  />

                  <FieldError
                    message={infoErrors.email}
                  />
                </label>

                <label className="font-bold text-slate-700 sm:col-span-2">
                  Street address *

                  <input
                    className={inputClass}
                    name="address"
                    value={information.address}
                    onChange={updateInformation}
                    autoComplete="street-address"
                  />

                  <FieldError
                    message={infoErrors.address}
                  />
                </label>

                <label className="font-bold text-slate-700">
                  City *

                  <input
                    className={inputClass}
                    name="city"
                    value={information.city}
                    onChange={updateInformation}
                    autoComplete="address-level2"
                  />

                  <FieldError
                    message={infoErrors.city}
                  />
                </label>

                <label className="font-bold text-slate-700">
                  Province *

                  <select
                    className={inputClass}
                    name="province"
                    value={information.province}
                    onChange={updateInformation}
                    autoComplete="address-level1"
                  >
                    <option>Ontario</option>
                    <option>Quebec</option>
                    <option>Alberta</option>
                    <option>British Columbia</option>
                    <option>Manitoba</option>
                    <option>New Brunswick</option>
                    <option>
                      Newfoundland and Labrador
                    </option>
                    <option>Nova Scotia</option>
                    <option>
                      Prince Edward Island
                    </option>
                    <option>Saskatchewan</option>
                  </select>

                  <FieldError
                    message={infoErrors.province}
                  />
                </label>

                <label className="font-bold text-slate-700">
                  Postal code *

                  <input
                    className={inputClass}
                    name="postalCode"
                    value={information.postalCode}
                    onChange={updateInformation}
                    autoComplete="postal-code"
                    placeholder="A1A 1A1"
                  />

                  <FieldError
                    message={infoErrors.postalCode}
                  />
                </label>
              </div>

              <div className="mt-8 flex flex-wrap justify-between gap-3">
                <Link
                  to="/cart"
                  className="rounded-full border border-purple-300 px-5 py-3 font-black text-purple-800 hover:bg-purple-50"
                >
                  Back to cart
                </Link>

                <button
                  type="submit"
                  className="rounded-full bg-purple-700 px-6 py-3 font-black text-white hover:bg-purple-800"
                >
                  Continue to payment
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={placeOrder} noValidate>
              <p className="font-black uppercase tracking-wider text-purple-700">
                Step 3 of 4
              </p>

              <h1 className="mt-2 text-3xl font-black text-purple-950">
                Payment
              </h1>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <label className="font-bold text-slate-700 sm:col-span-2">
                  Name on card *

                  <input
                    className={inputClass}
                    name="cardName"
                    value={payment.cardName}
                    onChange={updatePayment}
                    autoComplete="cc-name"
                  />

                  <FieldError
                    message={paymentErrors.cardName}
                  />
                </label>

                <label className="font-bold text-slate-700 sm:col-span-2">
                  Card number *

                  <input
                    className={inputClass}
                    name="cardNumber"
                    value={payment.cardNumber}
                    onChange={updatePayment}
                    inputMode="numeric"
                    autoComplete="cc-number"
                    placeholder="4242 4242 4242 4242"
                  />

                  <FieldError
                    message={
                      paymentErrors.cardNumber
                    }
                  />
                </label>

                <label className="font-bold text-slate-700">
                  Expiry date *

                  <input
                    className={inputClass}
                    name="expiry"
                    value={payment.expiry}
                    onChange={updatePayment}
                    autoComplete="cc-exp"
                    placeholder="MM/YY"
                  />

                  <FieldError
                    message={paymentErrors.expiry}
                  />
                </label>

                <label className="font-bold text-slate-700">
                  Security code *

                  <input
                    className={inputClass}
                    name="cvv"
                    value={payment.cvv}
                    onChange={updatePayment}
                    inputMode="numeric"
                    autoComplete="cc-csc"
                    placeholder="123"
                  />

                  <FieldError
                    message={paymentErrors.cvv}
                  />
                </label>
              </div>

              <div className="mt-8 rounded-3xl bg-purple-50 p-5">
                <h2 className="font-black text-purple-950">
                  Delivering to
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {information.firstName}{" "}
                  {information.lastName}
                  <br />
                  {information.address},{" "}
                  {information.city},{" "}
                  {information.province}{" "}
                  {information.postalCode}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setStep(2);

                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    });
                  }}
                  className="rounded-full border border-purple-300 px-5 py-3 font-black text-purple-800 hover:bg-purple-50"
                >
                  Back to information
                </button>

                <button
                  type="submit"
                  disabled={isCompletingOrder}
                  className="rounded-full bg-purple-700 px-6 py-3 font-black text-white hover:bg-purple-800 disabled:cursor-not-allowed disabled:bg-purple-400"
                >
                  {isCompletingOrder
                    ? "Placing order..."
                    : "Place order"}
                </button>
              </div>
            </form>
          )}
        </section>

        <aside className="h-fit rounded-3xl bg-purple-950 p-6 text-white lg:sticky lg:top-28">
          <h2 className="text-xl font-black">
            Order summary
          </h2>

          <div className="mt-5 max-h-64 space-y-4 overflow-auto pr-1">
            {cartItems.map(
              ({
                key,
                product,
                size,
                quantity,
              }) => (
                <div key={key} className="flex gap-3">
                  <img
                    src={product.image}
                    alt=""
                    className="h-16 w-16 rounded-xl object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-extrabold">
                      {product.name}
                    </p>

                    <p className="text-xs text-purple-200">
                      Size {size} · Qty {quantity}
                    </p>

                    <p className="mt-1 text-sm font-bold">
                      {formatCurrency(
                        product.price * quantity,
                      )}
                    </p>
                  </div>
                </div>
              ),
            )}
          </div>

          <dl className="mt-6 space-y-3 border-t border-purple-700 pt-5 text-sm">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>
                {formatCurrency(subtotal)}
              </dd>
            </div>

            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd>
                {shipping
                  ? formatCurrency(shipping)
                  : "Free"}
              </dd>
            </div>

            <div className="flex justify-between">
              <dt>Tax</dt>
              <dd>{formatCurrency(tax)}</dd>
            </div>

            <div className="flex justify-between border-t border-purple-700 pt-3 text-lg font-black">
              <dt>Total</dt>
              <dd>{formatCurrency(total)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}