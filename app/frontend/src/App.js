import React, { useState } from "react";
import "@/App.css";
import { ShoppingCart, Phone, MapPin, X, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

const WHATSAPP_NUMBER = "+919187445821";

const menuItems = [
  {
    id: 1,
    name: "Veg Momo",
    price: 100,
    description: "Fresh vegetables wrapped in soft dough, steamed to perfection",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA0MTJ8MHwxfHNlYXJjaHw0fHxkZWxpY2lvdXMlMjBtb21vJTIwZHVtcGxpbmdzJTIwc3RlYW0lMjBmcmllZCUyMGpob2wlMjBuZXBhbGklMjBmb29kfGVufDB8fHx8MTc3MDE0MjYxM3ww&ixlib=rb-4.1.0&q=85",
    category: "veg"
  },
  {
    id: 2,
    name: "Chicken Momo",
    price: 120,
    description: "Juicy chicken filling with aromatic spices, a customer favorite",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA0MTJ8MHwxfHNlYXJjaHw0fHxkZWxpY2lvdXMlMjBtb21vJTIwZHVtcGxpbmdzJTIwc3RlYW0lMjBmcmllZCUyMGpob2wlMjBuZXBhbGklMjBmb29kfGVufDB8fHx8MTc3MDE0MjYxM3ww&ixlib=rb-4.1.0&q=85",
    category: "non-veg"
  },
  {
    id: 3,
    name: "Fried Momo",
    price: 130,
    description: "Crispy golden-fried momos with crunchy texture and savory taste",
    image: "https://images.unsplash.com/photo-1627483848653-43336b8eecbd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjBmcmllZCUyMGR1bXBsaW5ncyUyMHBsYXRlfGVufDB8fHx8MTc3MDE0MjY0M3ww&ixlib=rb-4.1.0&q=85",
    category: "fried"
  },
  {
    id: 4,
    name: "Steam Momo",
    price: 110,
    description: "Classic steamed momos, healthy and delicious",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA0MTJ8MHwxfHNlYXJjaHw0fHxkZWxpY2lvdXMlMjBtb21vJTIwZHVtcGxpbmdzJTIwc3RlYW0lMjBmcmllZCUyMGpob2wlMjBuZXBhbGklMjBmb29kfGVufDB8fHx8MTc3MDE0MjYxM3ww&ixlib=rb-4.1.0&q=85",
    category: "steam"
  },
  {
    id: 5,
    name: "Jhol Momo",
    price: 140,
    description: "Momos served in spicy tangy soup - a flavor explosion! 🌶️",
    image: "https://images.unsplash.com/photo-1664138218128-2dcf791a9d27?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA0MTJ8MHwxfHNlYXJjaHwzfHxkZWxpY2lvdXMlMjBtb21vJTIwZHVtcGxpbmdzJTIwc3RlYW0lMjBmcmllZCUyMGpob2wlMjBuZXBhbGklMjBmb29kfGVufDB8fHx8MTc3MDE0MjYxM3ww&ixlib=rb-4.1.0&q=85",
    category: "jhol"
  },
  {
  id: 6,
  name: "Gobi Manchurian",
  price: 50,
  description: "Crispy fried cauliflower tossed in spicy, tangy Indo-Chinese sauce 🔥",
  image: "https://i.pinimg.com/originals/c7/ab/5a/c7ab5a4e199bf45b6f4ebeac333d9843.png",
  category: "chinese"
},

{
  id: 7,
  name: "Chicken Noodles",
  price: 180,
  description: "Stir-fried noodles with juicy chicken, fresh veggies, and savory sauces 🍗🍜",
  image: "https://tastysouthindianfoods.com.au/wp-content/uploads/2024/07/chicken-noodles.jpg",
  category: "chinese"
},

{
  id: 8,
  name: "Veg Noodles",
  price: 150,
  description: "Classic stir-fried noodles loaded with fresh vegetables and mild spices 🥕🥬",
  image: "https://vegecravings.com/wp-content/uploads/2017/03/veg-hakka-noodles-recipe-with-step-by-step-instructions.jpg",
  category: "chinese"
},
{
  id: 9,
  name: "Chicken Rice",
  price: 180,
  description: "Flavorful rice cooked with tender chicken pieces and aromatic spices 🍗🍚",
  image: "https://www.kannammacooks.com/wp-content/uploads/street-style-chicken-rice-recipe-1-3.jpg",
  category: "chinese"
},
{
  id: 10,
  name: "Veg Fried Rice",
  price: 150,
  description: "Wok-tossed rice with fresh vegetables, soy sauce, and light spices 🍳🥕",
  image: "https://nazeerfoodcourt.com/wp-content/uploads/2023/03/veg-fried-rice.jpg",
  category: "chinese"
},
{
  id: 10,
  name: "Chicken 65",
  price: 150,
  description: "Wok-tossed rice with fresh vegetables, soy sauce, and light spices 🍳🥕",
  image: "https://nazeerfoodcourt.com/wp-content/uploads/2023/03/veg-fried-rice.jpg",
  category: "chinese"
}
];

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [orderType, setOrderType] = useState("takeaway");
  const [customerDetails, setCustomerDetails] = useState({
    name: "",
    phone: "",
    address: ""
  });

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
    toast.success(`${item.name} added to cart!`);
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
    toast.info("Item removed from cart");
  };

  const updateQuantity = (itemId, change) => {
    setCart(cart.map(item => {
      if (item.id === itemId) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const getTotalAmount = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const handleOrderSubmit = (e) => {
    e.preventDefault();
    
    if (cart.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    if (!customerDetails.name || !customerDetails.phone) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (orderType === "delivery" && !customerDetails.address) {
      toast.error("Please provide delivery address");
      return;
    }

    // Format order message for WhatsApp
    let message = `🍜 *New Order from Two Steps Momo Hub*\n\n`;
    message += `*Customer Details:*\n`;
    message += `Name: ${customerDetails.name}\n`;
    message += `Phone: ${customerDetails.phone}\n`;
    message += `Order Type: ${orderType === "takeaway" ? "Takeaway/Dine-in" : "Home Delivery"}\n`;
    if (orderType === "delivery") {
      message += `Address: ${customerDetails.address}\n`;
    }
    message += `\n*Order Items:*\n`;
    cart.forEach(item => {
      message += `• ${item.name} x${item.quantity} - ₹${item.price * item.quantity}\n`;
    });
    message += `\n*Total Amount: ₹${getTotalAmount()}*`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    // Reset form
    setCart([]);
    setShowOrderForm(false);
    setShowCart(false);
    setCustomerDetails({ name: "", phone: "", address: "" });
    toast.success("Order sent via WhatsApp!");
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-brand-cream font-primary">
      <Toaster position="top-center" richColors />

      {/* Floating Cart Button */}
      {cart.length > 0 && (
        <button
          onClick={() => setShowCart(true)}
          className="floating-cart bg-brand-orange text-white p-4 rounded-full shadow-lg"
          data-testid="floating-cart-button"
        >
          <ShoppingCart size={24} />
          <span className="cart-badge" data-testid="cart-item-count">{getTotalItems()}</span>
        </button>
      )}

      {/* Hero Section */}
      <section
        className="hero-section"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA0MTJ8MHwxfHNlYXJjaHw0fHxkZWxpY2lvdXMlMjBtb21vJTIwZHVtcGxpbmdzJTIwc3RlYW0lMjBmcmllZCUyMGpob2wlMjBuZXBhbGklMjBmb29kfGVufDB8fHx8MTc3MDE0MjYxM3ww&ixlib=rb-4.1.0&q=85')`
        }}
        data-testid="hero-section"
      >
        <div className="hero-overlay"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-secondary font-bold text-white mb-4 tracking-wide">
            Two Steps Momo & Chinese Corner
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 font-medium">
            Fresh Momos, Just Two Steps Away
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => scrollToSection('menu')}
              className="bg-brand-orange hover:bg-[#E65100] text-white rounded-full px-8 py-6 text-lg font-secondary font-bold uppercase tracking-wider shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 active:scale-95"
              data-testid="order-now-button"
            >
              Order Now
            </Button>
            <Button
              onClick={() => scrollToSection('menu')}
              className="bg-white border-2 border-white text-brand-orange hover:bg-white/90 rounded-full px-8 py-6 text-lg font-secondary font-bold uppercase tracking-wider transition-all"
              data-testid="view-menu-button"
            >
              View Menu
            </Button>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-12 md:py-16 px-4" data-testid="menu-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-secondary font-bold text-gray-900 mb-4 tracking-wide">
              Our Menu
            </h2>
            <p className="text-lg text-gray-600 font-primary">
              Handcrafted momos with love and authentic flavors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="menu-card bg-white rounded-2xl shadow-sm hover:shadow-md border border-orange-100 overflow-hidden group"
                data-testid={`menu-item-${item.id}`}
              >
                <div className="h-48 w-full overflow-hidden relative bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-secondary font-bold text-gray-900 mb-2">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-secondary font-bold text-brand-orange">
                      ₹{item.price}
                    </span>
                    <Button
                      onClick={() => addToCart(item)}
                      className="add-to-cart-btn bg-brand-orange hover:bg-[#E65100] text-white rounded-full px-6 py-2 font-secondary font-bold uppercase text-sm"
                      data-testid={`add-to-cart-${item.id}`}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 md:py-16 px-4 bg-white" data-testid="about-section">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-4xl md:text-5xl font-secondary font-bold text-gray-900 mb-6 tracking-wide">
                About Us
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Welcome to <span className="font-bold text-brand-orange">Two Steps Momo & Chinese Corner</span>, 
                  where every momo tells a story of tradition, flavor, and love.
                </p>
                <p>
                  We're a local momo restaurant dedicated to bringing you authentic, fresh, and 
                  delicious momos made from the finest ingredients. Each momo is handcrafted with 
                  care, ensuring every bite is a memorable experience.
                </p>
                <p>
                  Whether you're dining in, taking away, or ordering for home delivery, we promise 
                  to serve you with the same warmth and quality that has made us a favorite in the 
                  community.
                </p>
                <p className="font-bold text-brand-orange text-lg">
                  Fresh Momos, Just Two Steps Away! 🥟
                </p>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <img
                src="https://images.unsplash.com/photo-1765267642194-1355aafa06f8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA0MTJ8MHwxfHNlYXJjaHwyfHxkZWxpY2lvdXMlMjBtb21vJTIwZHVtcGxpbmdzJTIwc3RlYW0lMjBmcmllZCUyMGpob2wlMjBuZXBhbGklMjBmb29kfGVufDB8fHx8MTc3MDE0MjYxM3ww&ixlib=rb-4.1.0&q=85"
                alt="Making fresh momos"
                className="rounded-2xl shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 md:py-16 px-4" data-testid="contact-section">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-secondary font-bold text-gray-900 mb-8 tracking-wide">
            Contact Us
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <Phone className="w-12 h-12 text-brand-orange mx-auto mb-4" />
              <h3 className="font-secondary font-bold text-lg mb-2">Phone</h3>
              <p className="text-gray-600">+91 9986202508</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <MapPin className="w-12 h-12 text-brand-orange mx-auto mb-4" />
              <h3 className="font-secondary font-bold text-lg mb-2">Location</h3>
              <p className="text-gray-600 text-sm">
                Two Steps Momo & Chinese Corner<br />
                [White City Layout]<br />
                [Banglore], [Karnataka], India - [490050]
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <div className="flex justify-center mb-4">
                <svg className="w-12 h-12 text-brand-orange" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <h3 className="font-secondary font-bold text-lg mb-2">WhatsApp</h3>
              <Button
                onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}`, '_blank')}
                className="bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full px-6 py-2 font-secondary font-bold mt-2"
                data-testid="whatsapp-contact-button"
              >
                Chat with Us
              </Button>
            </div>
          </div>
          <div className="mt-8 bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="font-secondary font-bold text-lg mb-4">Find Us</h3>
            <div className="bg-gray-200 h-64 rounded-xl flex items-center justify-center">
              <iframe
  src=" https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2561.685811499733!2d77.71228168352107!3d13.016393316493946!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae104cd160cabd%3A0xb5ded6ddd7fc6c31!2sShubh%20Sadan%2C%20299%2C%20White%20City%20Layout%2C%20Dominic%20Layout%2C%20Hosabasavanapura%2C%20Krishnarajapuram%2C%20Bengaluru%2C%20Karnataka%20560049!5e0!3m2!1sen!2sin!4v1770193722456!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade
 "
  className="w-full h-64 rounded-xl"
  style={{ border: 0 }}
  allowFullScreen=""
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
></iframe>

            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-secondary font-bold mb-2">Two Steps Momo & Chinese Corner</h3>
          <p className="text-gray-400 mb-4">Fresh Momos, Just Two Steps Away</p>
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Two Steps Momo & Chinese Corner. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Cart Dialog */}
      <Dialog open={showCart} onOpenChange={setShowCart}>
        <DialogContent className="max-w-md" data-testid="cart-dialog">
          <DialogHeader>
            <DialogTitle className="font-secondary text-2xl">Your Cart</DialogTitle>
          </DialogHeader>
          <div className="max-h-96 overflow-y-auto">
            {cart.length === 0 ? (
              <p className="text-center text-gray-500 py-8">Your cart is empty</p>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 border-b pb-4" data-testid={`cart-item-${item.id}`}>
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                    <div className="flex-1">
                      <h4 className="font-secondary font-bold">{item.name}</h4>
                      <p className="text-brand-orange font-bold">₹{item.price}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateQuantity(item.id, -1)}
                        className="h-8 w-8 p-0 rounded-full"
                        data-testid={`decrease-quantity-${item.id}`}
                      >
                        <Minus size={16} />
                      </Button>
                      <span className="font-bold w-8 text-center" data-testid={`quantity-${item.id}`}>{item.quantity}</span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateQuantity(item.id, 1)}
                        className="h-8 w-8 p-0 rounded-full"
                        data-testid={`increase-quantity-${item.id}`}
                      >
                        <Plus size={16} />
                      </Button>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700"
                      data-testid={`remove-item-${item.id}`}
                    >
                      <X size={20} />
                    </Button>
                  </div>
                ))}
                <div className="flex justify-between items-center pt-4 border-t">
                  <span className="font-secondary font-bold text-lg">Total:</span>
                  <span className="font-secondary font-bold text-2xl text-brand-orange" data-testid="cart-total">
                    ₹{getTotalAmount()}
                  </span>
                </div>
              </div>
            )}
          </div>
          {cart.length > 0 && (
            <Button
              onClick={() => {
                setShowCart(false);
                setShowOrderForm(true);
              }}
              className="w-full bg-brand-orange hover:bg-[#E65100] text-white rounded-full py-6 font-secondary font-bold uppercase text-lg"
              data-testid="proceed-to-checkout"
            >
              Proceed to Order
            </Button>
          )}
        </DialogContent>
      </Dialog>

      {/* Order Form Dialog */}
      <Dialog open={showOrderForm} onOpenChange={setShowOrderForm}>
        <DialogContent className="max-w-md" data-testid="order-form-dialog">
          <DialogHeader>
            <DialogTitle className="font-secondary text-2xl">Complete Your Order</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleOrderSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name" className="font-secondary">Name *</Label>
              <Input
                id="name"
                value={customerDetails.name}
                onChange={(e) => setCustomerDetails({ ...customerDetails, name: e.target.value })}
                className="rounded-xl mt-1"
                required
                data-testid="customer-name-input"
              />
            </div>
            <div>
              <Label htmlFor="phone" className="font-secondary">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                value={customerDetails.phone}
                onChange={(e) => setCustomerDetails({ ...customerDetails, phone: e.target.value })}
                className="rounded-xl mt-1"
                required
                data-testid="customer-phone-input"
              />
            </div>
            <div>
              <Label className="font-secondary">Order Type *</Label>
              <RadioGroup value={orderType} onValueChange={setOrderType} className="mt-2" data-testid="order-type-radio-group">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="takeaway" id="takeaway" data-testid="order-type-takeaway" />
                  <Label htmlFor="takeaway" className="cursor-pointer">Order before coming to hotel (Takeaway/Dine-in)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="delivery" id="delivery" data-testid="order-type-delivery" />
                  <Label htmlFor="delivery" className="cursor-pointer">Home Delivery</Label>
                </div>
              </RadioGroup>
            </div>
            {orderType === "delivery" && (
              <div>
                <Label htmlFor="address" className="font-secondary">Delivery Address *</Label>
                <Textarea
                  id="address"
                  value={customerDetails.address}
                  onChange={(e) => setCustomerDetails({ ...customerDetails, address: e.target.value })}
                  className="rounded-xl mt-1"
                  rows={3}
                  required
                  data-testid="delivery-address-input"
                />
              </div>
            )}
            <div className="bg-orange-50 p-4 rounded-xl">
              <div className="flex justify-between mb-2">
                <span className="font-medium">Total Items:</span>
                <span className="font-bold">{getTotalItems()}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-secondary font-bold text-lg">Total Amount:</span>
                <span className="font-secondary font-bold text-2xl text-brand-orange">
                  ₹{getTotalAmount()}
                </span>
              </div>
            </div>
            <Button
              type="submit"
              className="w-full bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full py-6 font-secondary font-bold uppercase text-lg"
              data-testid="submit-order-button"
            >
              Send Order via WhatsApp
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default App;
