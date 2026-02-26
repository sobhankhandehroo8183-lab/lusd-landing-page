import { FaTwitter, FaDiscord, FaTelegram, FaGithub } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 text-transparent bg-clip-text mb-4">NFT PRO</h3>
            <p className="text-gray-400 text-sm">
              Premium NFT collection with unique digital assets and exclusive benefits for holders.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-400 hover:text-purple-400 transition">About</a></li>
              <li><a href="#roadmap" className="text-gray-400 hover:text-purple-400 transition">Roadmap</a></li>
              <li><a href="#team" className="text-gray-400 hover:text-purple-400 transition">Team</a></li>
              <li><a href="#faq" className="text-gray-400 hover:text-purple-400 transition">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#whitepaper" className="text-gray-400 hover:text-purple-400 transition">Whitepaper</a></li>
              <li><a href="#docs" className="text-gray-400 hover:text-purple-400 transition">Documentation</a></li>
              <li><a href="#terms" className="text-gray-400 hover:text-purple-400 transition">Terms</a></li>
              <li><a href="#privacy" className="text-gray-400 hover:text-purple-400 transition">Privacy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-purple-400 transition text-2xl"><FaTwitter /></a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition text-2xl"><FaDiscord /></a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition text-2xl"><FaTelegram /></a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition text-2xl"><FaGithub /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2026 NFT PRO. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer