const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 px-6 mt-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-yellow-400 text-xl font-bold mb-2">ShopEasy</h3>
          <p className="text-gray-400">Your one stop shop for everything!</p>
        </div>
        <div>
          <h4 className="font-bold mb-2">Quick Links</h4>
          <ul className="text-gray-400 space-y-1">
            <li><a href="/" className="hover:text-yellow-400">Home</a></li>
            <li><a href="/products" className="hover:text-yellow-400">Products</a></li>
            <li><a href="/login" className="hover:text-yellow-400">Login</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-2">Contact</h4>
          <p className="text-gray-400">support@shopeasy.com</p>
          <p className="text-gray-400">+91 98765 43210</p>
        </div>
      </div>
      <div className="text-center text-gray-500 mt-8">
        © 2026 ShopEasy. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;