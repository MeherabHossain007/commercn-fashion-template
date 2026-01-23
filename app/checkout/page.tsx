"use client";

import { useState } from "react";
import Image from "next/image";
import { Lock, Eye } from "lucide-react";
import { ActionButton } from "@/components/shared/action-button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { useRouter } from "next/navigation";
import { useCart } from "@/contexts/cart-context";

const GoogleIcon = ({ className }: { className?: string }) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path fill="currentColor" d="M10 1.875C8.88021 1.875 7.82552 2.08984 6.83594 2.51953C5.84635 2.9362 4.98372 3.51237 4.24805 4.24805C3.51237 4.98372 2.9362 5.84635 2.51953 6.83594C2.08984 7.82552 1.875 8.88021 1.875 10C1.875 11.1198 2.08984 12.1745 2.51953 13.1641C2.9362 14.1536 3.51237 15.0163 4.24805 15.752C4.98372 16.4876 5.84635 17.0638 6.83594 17.4805C7.82552 17.9102 8.88021 18.125 10 18.125C11.1198 18.125 12.1745 17.9102 13.1641 17.4805C14.1536 17.0638 15.0163 16.4876 15.752 15.752C16.4876 15.0163 17.0638 14.1536 17.4805 13.1641C17.9102 12.1745 18.125 11.1198 18.125 10C18.125 8.88021 17.9102 7.82552 17.4805 6.83594C17.0638 5.84635 16.4876 4.98372 15.752 4.24805C15.0163 3.51237 14.1536 2.9362 13.1641 2.51953C12.1745 2.08984 11.1198 1.875 10 1.875ZM10 16.25C9.14062 16.25 8.32682 16.0872 7.55859 15.7617C6.80339 15.4362 6.14258 14.9902 5.57617 14.4238C5.00977 13.8574 4.5638 13.1966 4.23828 12.4414C3.91276 11.6732 3.75 10.8594 3.75 10C3.75 9.14062 3.91276 8.32682 4.23828 7.55859C4.5638 6.80339 5.00977 6.14258 5.57617 5.57617C6.14258 5.00977 6.80339 4.5638 7.55859 4.23828C8.32682 3.91276 9.14062 3.75 10 3.75C10.8073 3.75 11.5658 3.89323 12.2754 4.17969C12.985 4.46615 13.6198 4.85677 14.1797 5.35156L14.1602 5.33203C14.2253 5.39714 14.2773 5.46875 14.3164 5.54688C14.3555 5.625 14.375 5.70964 14.375 5.80078C14.375 5.97005 14.3132 6.11654 14.1895 6.24023C14.0658 6.36393 13.9193 6.42578 13.75 6.42578C13.6719 6.42578 13.597 6.41276 13.5254 6.38672C13.4538 6.36068 13.3919 6.32161 13.3398 6.26953C12.8971 5.87891 12.3893 5.56966 11.8164 5.3418C11.2435 5.11393 10.638 5 10 5C9.3099 5 8.65885 5.13021 8.04688 5.39062C7.44792 5.65104 6.92057 6.00911 6.46484 6.46484C6.00911 6.92057 5.65104 7.44792 5.39062 8.04688C5.13021 8.65885 5 9.3099 5 10C5 10.6901 5.13021 11.3411 5.39062 11.9531C5.65104 12.5521 6.00911 13.0794 6.46484 13.5352C6.92057 13.9909 7.44792 14.349 8.04688 14.6094C8.65885 14.8698 9.3099 15 10 15C10.638 15 11.237 14.8893 11.7969 14.668C12.3698 14.4466 12.8743 14.1406 13.3105 13.75C13.7467 13.3594 14.1146 12.8971 14.4141 12.3633C14.7005 11.8294 14.8828 11.2435 14.9609 10.6055H10.625C10.4557 10.6055 10.3092 10.5436 10.1855 10.4199C10.0618 10.2962 10 10.1497 10 9.98047C10 9.81119 10.0618 9.66471 10.1855 9.54102C10.3092 9.41732 10.4557 9.35547 10.625 9.35547H15.625C15.7943 9.35547 15.9408 9.41732 16.0645 9.54102C16.1882 9.66471 16.25 9.81119 16.25 9.98047V10C16.25 10.8073 16.1068 11.5658 15.8203 12.2754C15.5339 12.985 15.1432 13.6198 14.6484 14.1797C14.1536 14.7396 13.5677 15.194 12.8906 15.543C12.2135 15.8919 11.4844 16.1003 10.7031 16.168C10.4036 16.2227 10.1432 16.25 9.92188 16.25H10Z" />
    </svg>
);



export default function CheckoutPage() {
    const router = useRouter();
    const { subtotal } = useCart();
    const [payment, setPayment] = useState("card");
    const [saveInfo, setSaveInfo] = useState(true);
    const [terms, setTerms] = useState(true);
    const [newsletter, setNewsletter] = useState(false);
    const total = subtotal > 0 ? subtotal + 12 : 1601;

    return (
        <main className="w-full max-w-[1384px] mx-auto px-4 md:px-0 pt-24 md:pt-32 pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 rounded-4xl p-6 bg-accent">
                {/* Left Column */}
                <div className="space-y-6">
                    {/* Express Checkout */}
                    <div className="bg-white rounded-2xl p-8 text-center">
                        <h2 className="font-bold text-xl mb-6">Express checkout</h2>
                        <div className="grid grid-cols-2 gap-4 justify-center">
                            <ActionButton label="Sign up with Google" className="p-3 group" variant="primary" size="md" icon={<GoogleIcon className="transition-colors group-hover:text-primary" />} />
                            <ActionButton label="Create an Account" className="p-3" variant="secondary" size="md" />
                        </div>
                    </div>
                    <div className="flex items-center gap-4 mt-8">
                        <div className="flex-1 h-px bg-border" />
                        <span className="text-text-secondary text-xs tracking-widest uppercase">Or continue below</span>
                        <div className="flex-1 h-px bg-border" />
                    </div>
                    {/* Contact & Shipping */}
                    <div className="bg-white rounded-2xl p-8 pt-6 space-y-5">
                        <div className="flex justify-between items-center">
                            <h3 className="font-bold text-xl">Contact & Shipping</h3>
                            <span className="text-xs text-text-secondary">* Required fields</span>
                        </div>

                        <Input label="Email Address" type="email" required />

                        <label className="flex items-center gap-3 cursor-pointer">
                            <Checkbox checked={newsletter} onCheckedChange={() => setNewsletter(!newsletter)} />
                            <span className="text-sm text-text-secondary">Email me with news and offers</span>
                        </label>

                        <div className="grid grid-cols-2 gap-4">
                            <Input label="First Name" required />
                            <Input label="Last Name" required />
                        </div>

                        <Input label="Company (Optional)" />
                        <Input label="Street Address" required />
                        <Input label="Apartment, suite, etc. (Optional)" />

                        <div className="grid grid-cols-3 gap-4">
                            <Input label="City" required />
                            <Input label="State" required />
                            <Input label="ZIP Code" required />
                        </div>

                        <Input label="Phone Number" type="tel" required />

                        <label className="flex items-center gap-3 cursor-pointer">
                            <Checkbox checked={saveInfo} onCheckedChange={() => setSaveInfo(!saveInfo)} />
                            <span className="text-sm">Save this information for next time</span>
                        </label>
                    </div>
                </div>

                {/* Right Column - Payment */}
                <div className="bg-white rounded-3xl p-8">
                    <h3 className="font-bold text-xl mb-6">Payment Method</h3>

                    <RadioGroup value={payment} onValueChange={setPayment} className="space-y-3">
                        {/* PayPal */}
                        <label htmlFor="paypal" className={`flex items-start justify-between p-4 rounded-xl border cursor-pointer transition-all ${payment === "paypal" ? "border-secondary" : "border-border hover:border-secondary"}`}>
                            <div className="flex items-center gap-3">
                                <RadioGroupItem value="paypal" id="paypal" className="mt-1" />
                                <div>
                                    <span className="font-bold">PayPal</span>
                                    <p className="text-xs text-text-secondary mt-1">You will be redirected to the PayPal website after submitting your order</p>
                                </div>
                            </div>
                            <Image src="/PayPal.svg" alt="PayPal" width={48} height={20} />
                        </label>

                        {/* Stripe */}
                        <label htmlFor="stripe" className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${payment === "stripe" ? "border-secondary" : "border-border hover:border-secondary"}`}>
                            <div className="flex items-center gap-3">
                                <RadioGroupItem value="stripe" id="stripe" className="mt-1" />
                                <div>
                                    <span className="font-bold">Stripe</span>
                                    <p className="text-xs text-text-secondary mt-1">You will be redirected to the PayPal website after submitting your order</p>
                                </div>
                            </div>
                            <Image src="/stripe.svg" alt="Stripe" width={48} height={20} />
                        </label>

                        {/* Credit Card */}
                        <div className={`p-4 rounded-xl border transition-all ${payment === "card" ? "border-secondary" : "border-border hover:border-secondary"}`}>
                            <label htmlFor="card" className="flex items-center justify-between cursor-pointer mb-2">
                                <div className="flex items-center gap-3">
                                    <RadioGroupItem value="card" id="card" />
                                    <span className="font-bold">Pay with Credit Card</span>
                                </div>
                                <div className="flex gap-2 items-center">
                                    <div className="border border-border h-8 rounded-md px-2 py-1 flex items-center justify-center">
                                        <Image src="/visa-logo.svg" alt="Visa" width={32} height={20} />
                                    </div>
                                    <div className="border border-border h-8 rounded-md px-2 py-1 flex items-center justify-center">
                                        <Image src="/Discover.svg" alt="Discover" width={32} height={20} />
                                    </div>
                                    <div className="border border-border h-8 rounded-md px-2 py-1 flex items-center justify-center">
                                        <Image src="/Mastercard.svg" alt="Mastercard" width={32} height={20} />
                                    </div>
                                    <div className="border border-border h-8 rounded-md px-2 py-1 flex items-center justify-center">
                                        <Image src="/Maestro.svg" alt="Maestro" width={32} height={20} />
                                    </div>
                                </div>
                            </label>

                            {/* Card Details */}
                            <div className="mt-5 space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="relative">
                                        <Input label="Card number" />
                                        <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary">
                                            <Eye className="size-5" />
                                        </button>
                                    </div>
                                    <Input label="Expiration Date" placeholder="MM/YY" />
                                </div>
                                <div className="relative w-full grid grid-cols-2 items-center justify-center gap-4 ">
                                    <Input label="Card Security Code" type="password" className="w-full" />
                                    <span className="text-text-accent text-xs hover:underline hover:text-text-secondary">What is this?</span>
                                </div>
                            </div>
                        </div>
                    </RadioGroup>

                    <p className="text-xs text-text-secondary flex items-center gap-2 mt-6">
                        <Lock className="size-4 shrink-0" />
                        We protect your payment information using encryption to provide bank-level security.
                    </p>

                    {/* Terms & Pay Button */}
                    <div className="mt-8 pt-6 border-t border-border space-y-5">
                        <label className="flex items-center gap-3 cursor-pointer">
                            <Checkbox checked={terms} onCheckedChange={() => setTerms(!terms)} />
                            <span className="text-sm">Please check to acknowledge our <span className="text-secondary">Privacy & Terms Policy</span></span>
                        </label>
                        <ActionButton
                            label={`Pay $${total.toLocaleString()}.00`}
                            variant="secondary"
                            size="lg"
                            className="w-full"
                            onClick={() => router.push("/order-confirmation")}
                        />
                    </div>
                </div>
            </div>
        </main>
    );
}
