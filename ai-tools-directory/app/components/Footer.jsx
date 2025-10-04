'use client';

export default function Footer() {
  const footerLinks = {
    categories: [
      'Productivity Tools',
      'Image Generators',
      'Text Generators',
      'Video Tools',
      'Art Generators',
      'Audio Generators',
      'All AI Tools',
    ],
    resources: [
      'Best AI Art Generators',
      'Best AI Image Generators',
      'Best AI Chatbots',
      'Best AI Text Generators',
      'Best AI 3D Generators',
      'All Resources',
    ],
    company: [
      'Contact Us',
      'Advertise',
      'Submit a Tool',
      'Request a Feature',
      'Create an account',
      'Login',
    ],
  };

  const socialLinks = [
    { name: 'LinkedIn', icon: '💼', href: '#' },
    { name: 'Twitter', icon: '𝕏', href: '#' },
    { name: 'YouTube', icon: '▶️', href: '#' },
    { name: 'Instagram', icon: '📷', href: '#' },
    { name: 'Facebook', icon: '👍', href: '#' },
  ];

  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                <span className="text-xl font-bold text-white">AI</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                ToolHub
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Discover and compare the best AI tools to supercharge your productivity and creativity. Join thousands of professionals already using AI.
            </p>
            <button className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white px-6 py-2 rounded-lg font-medium transition-all transform hover:scale-105">
              Sign up for free
            </button>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-bold mb-4">Categories</h3>
            <ul className="space-y-2">
              {footerLinks.categories.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-emerald-400 text-sm transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-bold mb-4">Resources</h3>
            <ul className="space-y-2">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-emerald-400 text-sm transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-bold mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-emerald-400 text-sm transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-4 py-8 border-t border-slate-800">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.href}
              className="w-12 h-12 bg-slate-800 hover:bg-gradient-to-r hover:from-emerald-500 hover:to-teal-600 rounded-lg flex items-center justify-center text-xl transition-all transform hover:scale-110 hover:shadow-lg hover:shadow-emerald-500/25"
              title={social.name}
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-slate-800 text-sm text-slate-500">
          <p>© 2025 AI ToolHub. All rights reserved.</p>
          <div className="flex items-center gap-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-emerald-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-emerald-400 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
