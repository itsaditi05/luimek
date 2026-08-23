import React, { useContext, useState, useEffect } from 'react';
import { Search, ShoppingCart, User, Menu, Download, Heart, X, ChevronRight, Package, LogOut, Info } from 'lucide-react'; // Info icon added
import { Link, useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { allProducts } from '../assets/assets';

const Navbar = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [showMenu, setShowMenu] = useState(false); 
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]); 
  
  const { getTotalCartItems, token, setToken } = useContext(ShopContext);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token');
    setToken('');
    navigate('/login');
  };

  useEffect(() => {
    if (showMenu) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [showMenu]);

  useEffect(() => {
    if (searchQuery.length > 0) {
      const filtered = allProducts.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filtered);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const handleProductClick = (id) => {
    setShowSearch(false);
    setSearchQuery("");
    setSearchResults([]);
    setShowMenu(false);
    navigate(`/product/${id}`);
  };

  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50">
      
      {/* Top Bar */}
      <div className="bg-black text-white text-xs py-2 px-4 md:px-8 flex justify-between items-center">
        <p className="hidden md:block text-gray-400">Premium Lighting Solutions for Modern Spaces</p>
        <div className="flex items-center space-x-6 w-full md:w-auto justify-between md:justify-end">
          <a href="/catalogue/CATALOGUE.pdf" download className="flex items-center gap-2 text-yellow-500 hover:text-white transition cursor-pointer font-bold uppercase tracking-wider">
            <Download size={14} /> <span>Download Catalogue</span>
          </a>
          <div className="flex space-x-4 text-gray-400">
            <span>Support</span>
            <Link to="/orders" className="hover:text-yellow-500 transition cursor-pointer">Track Order</Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center h-20">
          
          <Link to="/" className="flex-shrink-0 flex items-center cursor-pointer">
            <img src="/logo/Luimek-Logo.png" alt="LUIMEK" className="h-12 md:h-20 w-auto object-contain" />
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/" className="text-gray-700 hover:text-black font-medium text-sm uppercase tracking-wide transition">Home</Link>
            <Link to="/products" className="text-gray-700 hover:text-black font-medium text-sm uppercase tracking-wide transition">Products</Link>
            <Link to="/contact" className="text-gray-700 hover:text-black font-medium text-sm uppercase tracking-wide transition">Get in Touch</Link>
            <Link to="/about" className="text-gray-700 hover:text-black font-medium text-sm uppercase tracking-wide transition">About Us</Link>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <div onClick={() => setShowSearch(!showSearch)} className="cursor-pointer hover:text-yellow-600 transition">
                <Search size={22} color="black" />
            </div>
            <Link to="/wishlist" className="hidden md:block cursor-pointer hover:text-yellow-600 transition">
                <Heart size={22} color="black" />
            </Link>
            
            <div className="group relative">
                <Link to={token ? "/orders" : "/login"} className="cursor-pointer hover:text-yellow-600 transition block py-2">
                    <User size={22} color="black" />
                </Link>
                
                {token && (
                    <div className="hidden group-hover:block absolute right-0 top-full pt-2 z-50">
                        <div className="flex flex-col w-40 bg-white border border-gray-100 rounded-lg shadow-xl overflow-hidden">
                            <p onClick={() => navigate('/orders')} className="cursor-pointer hover:bg-gray-50 px-4 py-3 text-sm text-gray-700 flex items-center gap-2 border-b border-gray-50">
                                <Package size={16}/> My Orders
                            </p>
                            <p onClick={logout} className="cursor-pointer hover:bg-red-50 hover:text-red-600 px-4 py-3 text-sm text-gray-700 flex items-center gap-2 transition">
                                <LogOut size={16}/> Logout
                            </p>
                        </div>
                    </div>
                )}
            </div>
            
            <Link to="/cart" className="cursor-pointer hover:text-yellow-600 transition relative">
                <ShoppingCart size={22} color="black" />
                <span className="absolute -top-2 -right-2 bg-yellow-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {getTotalCartItems()}
                </span>
            </Link>
            
            <div className="md:hidden cursor-pointer" onClick={() => setShowMenu(true)}>
                <Menu size={24} color="black" />
            </div>
          </div>
        </div>

        {/* --- MOBILE MENU SIDEBAR --- */}
        <div className={`fixed inset-0 z-50 transform ${showMenu ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out md:hidden`}>
            <div className="absolute inset-0 bg-black/50" onClick={() => setShowMenu(false)}></div>
            
            <div className="absolute right-0 top-0 h-full w-[80%] bg-white shadow-2xl p-6 flex flex-col">
                <div className="flex justify-between items-center mb-8 border-b pb-4">
                    <span className="text-lg font-bold">MENU</span>
                    <X size={28} className="cursor-pointer" onClick={() => setShowMenu(false)} />
                </div>
                
                <div className="flex flex-col space-y-6">
                    <Link to="/" onClick={() => setShowMenu(false)} className="text-xl font-medium flex justify-between items-center text-gray-800">
                        Home <ChevronRight size={18} />
                    </Link>
                    
                    {!token ? (
                        <Link to="/login" onClick={() => setShowMenu(false)} className="text-xl font-medium flex justify-between items-center text-gray-800">
                            Login / Sign Up <ChevronRight size={18} />
                        </Link>
                    ) : (
                        <div onClick={() => {logout(); setShowMenu(false)}} className="text-xl font-medium flex justify-between items-center text-red-600 cursor-pointer">
                            Logout <LogOut size={18} />
                        </div>
                    )}

                    <Link to="/orders" onClick={() => setShowMenu(false)} className="text-xl font-medium flex justify-between items-center text-yellow-700 bg-yellow-50 p-2 rounded-lg -mx-2">
                        <span className="flex items-center gap-3"><Package size={20}/> My Orders</span> <ChevronRight size={18} />
                    </Link>
                    
                    <Link to="/products" onClick={() => setShowMenu(false)} className="text-xl font-medium flex justify-between items-center text-gray-800">
                        All Products <ChevronRight size={18} />
                    </Link>

                    {/* ✅ ADDED: About Us Link */}
                    <Link to="/about" onClick={() => setShowMenu(false)} className="text-xl font-medium flex justify-between items-center text-gray-800">
                        About Luimek <ChevronRight size={18} />
                    </Link>

                    <Link to="/contact" onClick={() => setShowMenu(false)} className="text-xl font-medium flex justify-between items-center text-gray-800">
                        Contact Us <ChevronRight size={18} />
                    </Link>
                </div>
            </div>
        </div>

        {/* Search Logic remains same... */}
        {showSearch && (
            <div className="absolute top-20 left-0 w-full bg-white shadow-xl z-50 border-t border-gray-100 animate-fadeIn p-4">
                <div className="max-w-3xl mx-auto">
                    <div className="flex items-center gap-2 border border-gray-300 rounded-full px-4 py-3 bg-gray-50 focus-within:bg-white focus-within:ring-2 focus-within:ring-yellow-400 transition">
                        <Search size={20} className="text-gray-400"/>
                        <input 
                            type="text" 
                            placeholder="Type to search..." 
                            className="w-full outline-none text-gray-700 bg-transparent"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            autoFocus
                        />
                        <X size={20} className="text-gray-400 cursor-pointer hover:text-red-500" onClick={() => {setShowSearch(false); setSearchQuery("")}} />
                    </div>
                    {searchQuery && (
                        <div className="mt-4 max-h-64 overflow-y-auto bg-white rounded-lg border border-gray-100 shadow-inner scrollbar-thin">
                            {searchResults.length > 0 ? (
                                searchResults.map((product) => (
                                    <div 
                                        key={product.id}
                                        onClick={() => handleProductClick(product.id)}
                                        className="flex items-center gap-4 p-3 hover:bg-gray-50 cursor-pointer border-b last:border-none transition"
                                    >
                                        <img src={product.image} alt={product.name} className="w-12 h-12 object-contain rounded bg-gray-100" />
                                        <div>
                                            <h4 className="font-bold text-gray-800 text-sm">{product.name}</h4>
                                            <p className="text-xs text-gray-500">{product.category}</p>
                                        </div>
                                        <span className="ml-auto font-bold text-sm text-yellow-600">₹{product.price}</span>
                                    </div>
                                ))
                            ) : (
                                <div className="p-4 text-center text-gray-500 text-sm">No products found for "{searchQuery}"</div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;