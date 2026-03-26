import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';

const RestaurantDetail = () => {
    const { id } = useParams();
    const { cartItems, addToCart, removeFromCart, cartTotal } = useCart();
    const [menuItems, setMenuItems] = useState([]);
    const [restaurant, setRestaurant] = useState(null);
    
    // State to handle which categories are expanded
    const [openCategories, setOpenCategories] = useState({});

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get('http://localhost:8000/restaurants');
                setRestaurant(res.data.find(r => r.id === parseInt(id)));
                
                const menuRes = await axios.get(`http://localhost:8000/restaurants/${id}/menu`);
                setMenuItems(menuRes.data);
                
                // Logic: Open the first category by default so the page isn't empty
                if(menuRes.data.length > 0) {
                    const initialCat = menuRes.data[0].category || "Main Course";
                    setOpenCategories({ [initialCat]: true });
                }
            } catch (err) { console.error("Error loading menu:", err); }
        };
        fetchData();
    }, [id]);

    const toggleCategory = (category) => {
        setOpenCategories(prev => ({
            ...prev,
            [category]: !prev[category]
        }));
    };

    // Grouping logic
    const groupedMenu = menuItems.reduce((acc, item) => {
        const cat = item.category || "Main Course";
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(item);
        return acc;
    }, {});

    if (!restaurant) return <div className="text-center py-20 font-bold text-gray-400 uppercase tracking-widest">Loading...</div>;

    return (
        <div className="max-w-3xl mx-auto px-4 py-8 min-h-screen bg-white">
            {/* Restaurant Details Section */}
            <div className="border-b-2 border-dashed border-gray-200 pb-6 mb-8">
                <h1 className="text-3xl font-black text-gray-800 tracking-tight">{restaurant.name}</h1>
                <p className="text-gray-400 text-sm mt-1 font-medium">{restaurant.description}</p>
                <div className="mt-4 flex items-center gap-4 text-xs font-bold text-gray-500">
                    <span className="text-green-700 bg-green-50 px-2 py-1 rounded">★ 4.2</span>
                    <span>•</span>
                    <span>30 MINS</span>
                    <span>•</span>
                    <span>₹300 FOR TWO</span>
                </div>
            </div>

            {/* Collapsible Menu Categories */}
            <div className="space-y-2">
                {Object.entries(groupedMenu).map(([category, items]) => (
                    <div key={category} className="border-b-8 border-gray-50 last:border-0">
                        {/* THE CLICKABLE HEADER */}
                        <button 
                            onClick={() => toggleCategory(category)}
                            className="w-full flex justify-between items-center py-5 text-left transition-all hover:bg-gray-50 px-2 rounded-lg"
                        >
                            <h2 className="text-xl font-black text-gray-800 capitalize">
                                {category} <span className="text-gray-400 text-sm ml-2">({items.length})</span>
                            </h2>
                            <span className={`transform transition-transform duration-300 ${openCategories[category] ? 'rotate-180' : ''}`}>
                                ⬇️
                            </span>
                        </button>

                        {/* THE HIDDEN ITEM LIST */}
                        {openCategories[category] && (
                            <div className="px-2 divide-y divide-gray-100 animate-slide-down">
                                {items.map(item => {
                                    const inCart = cartItems.find(i => i.id === item.id);
                                    return (
                                        <div key={item.id} className="flex justify-between items-center py-8 gap-6">
                                            <div className="flex-1">
                                                <div className="w-4 h-4 border-2 border-green-600 flex items-center justify-center mb-1">
                                                    <div className="w-2 h-2 rounded-full bg-green-600"></div>
                                                </div>
                                                <h4 className="text-lg font-bold text-gray-700 capitalize">{item.name}</h4>
                                                <p className="text-gray-900 font-bold text-sm">₹{item.price}</p>
                                                <p className="text-gray-400 text-xs mt-3 leading-relaxed italic">{item.description}</p>
                                            </div>
                                            
                                            <div className="relative w-36 h-28 flex-shrink-0">
                                                <img src={item.image_url} className="w-full h-full object-cover rounded-2xl shadow-sm border border-gray-100" alt={item.name} />
                                                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white shadow-2xl border border-gray-200 rounded-lg flex items-center min-w-[100px] justify-between h-9 px-2">
                                                    {!inCart ? (
                                                        <button 
                                                            onClick={() => addToCart(item)}
                                                            className="w-full text-green-600 font-black text-xs uppercase tracking-tighter"
                                                        >Add</button>
                                                    ) : (
                                                        <>
                                                            <button onClick={() => removeFromCart(item.id)} className="text-gray-300 font-bold text-lg px-2 hover:text-red-500 transition-colors">-</button>
                                                            <span className="text-green-600 font-black text-sm">{inCart.quantity}</span>
                                                            <button onClick={() => addToCart(item)} className="text-green-600 font-bold text-lg px-2 hover:text-green-800 transition-colors">+</button>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Swiggy Style View Cart Footer */}
            {cartItems.length > 0 && (
                <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] md:w-[550px] bg-[#60b246] text-white p-4 rounded-xl flex justify-between items-center shadow-2xl z-50 transform transition-all hover:scale-[1.02]">
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-bold opacity-80">Cart Total</span>
                        <span className="font-black text-sm uppercase">{cartItems.length} Items | ₹{cartTotal}</span>
                    </div>
                    <Link to="/checkout" className="uppercase font-black text-sm flex items-center gap-2 hover:translate-x-1 transition-transform">
                        View Cart <span className="bg-white/20 p-1 rounded-full text-lg">🛒</span>
                    </Link>
                </div>
            )}
        </div>
    );
};

export default RestaurantDetail;