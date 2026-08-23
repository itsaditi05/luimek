import React, { useState, useContext } from 'react';
import { Users, ShoppingBag, LogOut, Package, BarChart3, Search, PlusCircle, Store, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('orders'); // 'orders', 'users', 'pos'
  const { setToken } = useContext(ShopContext);
  const navigate = useNavigate();

  // --- DUMMY DATA (Mixed Online & Store) ---
  const [ordersData, setOrdersData] = useState([
    { id: "ORD-001", user: "Amit Sharma", email: "amit@gmail.com", amount: "₹3,500", status: "Pending", date: "Dec 26", type: "Online" },
    { id: "ORD-002", user: "Priya Verma", email: "priya@yahoo.com", amount: "₹1,200", status: "Delivered", date: "Dec 24", type: "Store" }, // ✅ Store Order
    { id: "ORD-003", user: "Rahul Singh", email: "rahul@gmail.com", amount: "₹5,600", status: "Shipped", date: "Dec 23", type: "Online" },
  ]);

  // --- NEW SALE FORM STATE ---
  const [newOrder, setNewOrder] = useState({
      name: '',
      email: '',
      product: '',
      amount: '',
      date: new Date().toISOString().split('T')[0]
  });

  const handleAddOrder = (e) => {
      e.preventDefault();
      // Yahan data backend mein save hoga, abhi hum list update kar rahe hain
      const newEntry = {
          id: `ORD-${Math.floor(Math.random() * 1000)}`,
          user: newOrder.name,
          email: newOrder.email,
          amount: `₹${newOrder.amount}`,
          status: "Delivered", // Store se liya toh delivered hi hoga
          date: newOrder.date,
          type: "Store" // ✅ Mark as Store Order
      };
      setOrdersData([newEntry, ...ordersData]);
      alert("Store Order Added Successfully!");
      setActiveTab('orders'); // Wapas list par bhejo
      setNewOrder({ name: '', email: '', product: '', amount: '', date: '' });
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setToken('');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      
      {/* --- SIDEBAR --- */}
      <div className="w-64 bg-black text-white p-6 hidden md:flex flex-col">
        <h2 className="text-2xl font-bold text-yellow-500 mb-10">Admin Panel</h2>
        
        <nav className="flex-1 space-y-4">
            <button onClick={() => setActiveTab('orders')} className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition ${activeTab === 'orders' ? 'bg-yellow-500 text-black font-bold' : 'text-gray-400 hover:text-white'}`}>
                <ShoppingBag size={20} /> All Orders
            </button>
            {/* ✅ NEW TAB: Store Entry */}
            <button onClick={() => setActiveTab('pos')} className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition ${activeTab === 'pos' ? 'bg-yellow-500 text-black font-bold' : 'text-gray-400 hover:text-white'}`}>
                <PlusCircle size={20} /> New Store Sale
            </button>
            <button onClick={() => setActiveTab('users')} className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition ${activeTab === 'users' ? 'bg-yellow-500 text-black font-bold' : 'text-gray-400 hover:text-white'}`}>
                <Users size={20} /> Users
            </button>
        </nav>

        <button onClick={handleLogout} className="flex items-center gap-3 text-red-400 hover:text-red-300 mt-auto">
            <LogOut size={20} /> Logout
        </button>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="flex-1 p-6 md:p-10 overflow-y-auto">
        
        <div className="md:hidden flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Admin Panel</h2>
            <button onClick={handleLogout}><LogOut size={20} className="text-red-500"/></button>
        </div>

        {/* Header */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6 capitalize">{activeTab === 'pos' ? 'Add Store Sale' : activeTab}</h2>

        {/* --- 1. ORDERS LIST VIEW --- */}
        {activeTab === 'orders' && (
             <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                                <th className="p-4">Order ID</th>
                                <th className="p-4">Type</th> {/* New Column */}
                                <th className="p-4">Customer</th>
                                <th className="p-4">Amount</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                            {ordersData.map(order => (
                                <tr key={order.id} className="hover:bg-gray-50">
                                    <td className="p-4 font-mono font-bold">{order.id}</td>
                                    <td className="p-4">
                                        {order.type === 'Store' ? (
                                            <span className="flex items-center gap-1 text-purple-600 font-bold bg-purple-50 px-2 py-1 rounded w-fit text-xs">
                                                <Store size={14}/> Store
                                            </span>
                                        ) : (
                                            <span className="flex items-center gap-1 text-blue-600 font-bold bg-blue-50 px-2 py-1 rounded w-fit text-xs">
                                                <Package size={14}/> Online
                                            </span>
                                        )}
                                    </td>
                                    <td className="p-4">
                                        <p className="font-bold">{order.user}</p>
                                        <p className="text-xs text-gray-400">{order.email}</p>
                                    </td>
                                    <td className="p-4 font-bold">{order.amount}</td>
                                    <td className="p-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                            order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                                            order.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                                            'bg-blue-100 text-blue-700'
                                        }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="p-4 text-gray-500">{order.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        )}

        {/* --- 2. POS / NEW SALE FORM --- */}
        {activeTab === 'pos' && (
            <div className="max-w-2xl bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                    <Store className="text-yellow-500"/> Offline / Store Purchase Entry
                </h3>
                
                <form onSubmit={handleAddOrder} className="space-y-5">
                    <div className="grid grid-cols-2 gap-5">
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">Customer Name</label>
                            <input required type="text" className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-400 outline-none" placeholder="John Doe" 
                                value={newOrder.name} onChange={(e) => setNewOrder({...newOrder, name: e.target.value})}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">Date</label>
                            <input required type="date" className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-400 outline-none"
                                value={newOrder.date} onChange={(e) => setNewOrder({...newOrder, date: e.target.value})}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Customer Email (For Link)</label>
                        <input required type="email" className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-400 outline-none" placeholder="john@example.com"
                            value={newOrder.email} onChange={(e) => setNewOrder({...newOrder, email: e.target.value})}
                        />
                        <p className="text-xs text-gray-400 mt-1">*Order will show up in this user's history.</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Product Details</label>
                        <input required type="text" className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-400 outline-none" placeholder="e.g. 2x Alpha Light, 1x Wall Washer"
                             value={newOrder.product} onChange={(e) => setNewOrder({...newOrder, product: e.target.value})}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Total Amount (₹)</label>
                        <input required type="number" className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-400 outline-none" placeholder="5000"
                            value={newOrder.amount} onChange={(e) => setNewOrder({...newOrder, amount: e.target.value})}
                        />
                    </div>

                    <button className="w-full bg-black text-white font-bold py-3 rounded-lg hover:bg-gray-800 transition flex items-center justify-center gap-2">
                        <CheckCircle size={18}/> Create Store Order
                    </button>
                </form>
            </div>
        )}

      </div>
    </div>
  );
};

export default AdminPanel;