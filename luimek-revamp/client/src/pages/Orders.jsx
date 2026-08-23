import React from 'react';
import { motion } from 'framer-motion';
import { Package, Truck, CheckCircle, Clock, ChevronRight, ShoppingBag, Store } from 'lucide-react';
import { Link } from 'react-router-dom';

// --- DUMMY ORDER DATA ---
const myOrders = [
  {
    id: "ORD-245890",
    date: "Dec 26, 2025",
    total: "₹3,500",
    status: "Processing",
    type: "Online", // ✅ Online Order
    items: [
      { name: "Modern Pendant Light", qty: 1, image: "/products/hanging-light.png" },
      { name: "LED Profile Light", qty: 2, image: "/products/img5.jpg" }
    ]
  },
  {
    id: "ORD-Store-001",
    date: "Dec 24, 2025",
    total: "₹1,200",
    status: "Delivered",
    type: "Store", // ✅ Store Order
    items: [
      { name: "Wall Washer", qty: 1, image: "/products/wall-washer.png" }
    ]
  },
  {
    id: "ORD-245800",
    date: "Nov 15, 2025",
    total: "₹5,600",
    status: "Delivered",
    type: "Online",
    items: [
      { name: "Alpha Light", qty: 4, image: "/products/Alpha.jpg" },
      { name: "Garden Light", qty: 2, image: "/products/garden light.jpg" }
    ]
  }
];

// Helper to get Status Color
const getStatusColor = (status) => {
    switch(status) {
        case 'Processing': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
        case 'Shipped': return 'bg-blue-100 text-blue-700 border-blue-200';
        case 'Delivered': return 'bg-green-100 text-green-700 border-green-200';
        default: return 'bg-gray-100 text-gray-700';
    }
};

const getStatusIcon = (status) => {
    switch(status) {
        case 'Processing': return <Clock size={16} />;
        case 'Shipped': return <Truck size={16} />;
        case 'Delivered': return <CheckCircle size={16} />;
        default: return <Package size={16} />;
    }
};

const Orders = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-8 pb-20 px-4 md:px-10">
      
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <ShoppingBag className="text-yellow-500" /> My Orders
        </h1>
        <p className="text-gray-500 mt-2">Track your past purchases and current order status.</p>
      </div>

      {/* Orders List */}
      <div className="max-w-4xl mx-auto space-y-6">
        {myOrders.length > 0 ? (
            myOrders.map((order, index) => (
                <motion.div 
                    key={order.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
                >
                    {/* Order Top Bar */}
                    <div className="bg-gray-50 p-4 md:px-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-100">
                        
                        {/* ✅ Source Badge (Online vs Store) */}
                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">Source</span>
                            {order.type === 'Store' ? (
                                <span className="flex items-center gap-1 text-purple-700 bg-purple-100 px-2 py-0.5 rounded text-xs font-bold w-fit border border-purple-200">
                                    <Store size={12}/> In-Store
                                </span>
                            ) : (
                                <span className="flex items-center gap-1 text-blue-700 bg-blue-100 px-2 py-0.5 rounded text-xs font-bold w-fit border border-blue-200">
                                    <Package size={12}/> Online
                                </span>
                            )}
                        </div>

                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">Order ID</span>
                            <span className="font-mono text-gray-900 font-bold">{order.id}</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">Date Placed</span>
                            <span className="text-gray-900 text-sm">{order.date}</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">Total Amount</span>
                            <span className="text-gray-900 font-bold">{order.total}</span>
                        </div>
                        
                        {/* Status Badge */}
                        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border ${getStatusColor(order.status)}`}>
                            {getStatusIcon(order.status)}
                            {order.status}
                        </div>
                    </div>

                    {/* Order Items */}
                    <div className="p-4 md:p-6">
                        <div className="space-y-4">
                            {order.items.map((item, idx) => (
                                <div key={idx} className="flex items-center gap-4">
                                    <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-sm font-bold text-gray-800">{item.name}</h4>
                                        <p className="text-xs text-gray-500">Qty: {item.qty}</p>
                                    </div>
                                    {order.type === 'Online' && (
                                        <Link to={`/product/${item.name}`} className="text-xs font-bold text-yellow-600 hover:text-yellow-700">
                                            Buy Again
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end gap-3">
                             <button className="text-sm font-medium text-gray-600 hover:text-black transition border border-gray-300 px-4 py-2 rounded-lg">
                                Invoice
                             </button>
                             {/* Track Order button only for Online orders */}
                             {order.type !== 'Store' && (
                                <button className="text-sm font-bold bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition flex items-center gap-2">
                                    Track Order <ChevronRight size={16} />
                                </button>
                             )}
                        </div>
                    </div>
                </motion.div>
            ))
        ) : (
            <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
                <Package size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-bold text-gray-900">No orders yet</h3>
                <p className="text-gray-500 mb-6">Looks like you haven't bought anything yet.</p>
                <Link to="/products" className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-bold">Start Shopping</Link>
            </div>
        )}
      </div>

    </div>
  );
};

export default Orders;