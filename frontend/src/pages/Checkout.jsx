import React from 'react';
import { useCart } from '../context/CartContext';
import { Navigate, Link } from 'react-router-dom';

const Checkout = () => {
    const { cartItems, cartTotal, addToCart, removeFromCart } = useCart();

    // Swiggy style fees
    const deliveryFee = 30;
    const platformFee = 5;
    const gst = Math.round(cartTotal * 0.05); // 5% GST
    const totalAmount = cartTotal + deliveryFee + platformFee + gst;

    if (cartItems.length === 0) return <Navigate to="/" />;

    return (
        <div className="min-h-screen bg-gray-100 py-10 px-4">
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-6">
                
                {/* Left: Address & Payment Placeholder */}
                <div className="flex-1 space-y-6">
                    <div className="bg-white p-6 rounded shadow-sm">
                        <h2 className="text-lg font-bold mb-4">Delivery Address</h2>
                        <p className="text-gray-600 text-sm">Home: 123, Anna Salai, Chennai, Tamil Nadu</p>
                        <button className="text-orange-500 font-bold text-xs mt-4 uppercase">Change</button>
                    </div>

                    <div className="bg-white p-6 rounded shadow-sm opacity-50">
                        <h2 className="text-lg font-bold mb-4">Payment Method</h2>
                        <p className="text-gray-400">Cash on Delivery (Available)</p>
                    </div>
                </div>

                {/* Right: Order Summary (The Bill) */}
                <div className="w-full md:w-[380px] bg-white p-6 rounded shadow-sm h-fit">
                    <h2 className="text-lg font-bold border-b pb-4 mb-4">Order Summary</h2>
                    
                    {/* Item List */}
                    <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                        {cartItems.map(item => (
                            <div key={item.id} className="flex justify-between items-center text-sm">
                                <div className="flex-1">
                                    <p className="font-medium text-gray-700">{item.name}</p>
                                    <p className="text-gray-400 text-xs">x {item.quantity}</p>
                                </div>
                                <div className="flex items-center gap-3 border rounded px-2 py-1">
                                    <button onClick={() => removeFromCart(item.id)} className="text-gray-400">-</button>
                                    <span className="text-green-600 font-bold">{item.quantity}</span>
                                    <button onClick={() => addToCart(item)} className="text-green-600">+</button>
                                </div>
                                <p className="w-16 text-right font-semibold ml-2">₹{item.price * item.quantity}</p>
                            </div>
                        ))}
                    </div>

                    {/* Bill Details */}
                    <div className="border-t pt-4 space-y-2 text-sm text-gray-600">
                        <div className="flex justify-between">
                            <span>Item Total</span>
                            <span>₹{cartTotal}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Delivery Fee</span>
                            <span>₹{deliveryFee}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Platform Fee</span>
                            <span>₹{platformFee}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>GST and Restaurant Charges</span>
                            <span>₹{gst}</span>
                        </div>
                    </div>

                    {/* Grand Total */}
                    <div className="border-t-2 border-black mt-4 pt-4 flex justify-between font-black text-lg">
                        <span>TO PAY</span>
                        <span>₹{totalAmount}</span>
                    </div>

                    <button 
                        onClick={() => alert("Order Placed Successfully!")}
                        className="w-full bg-[#60b246] text-white font-black py-3 mt-6 rounded uppercase hover:bg-green-700 transition"
                    >
                        Confirm Order
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Checkout;