import React from 'react';
import { FacebookIcon, MailIcon, PhoneIcon, MapPinIcon } from './icons';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">LER Co Ltd.</h3>
            <p className="text-gray-400">Your trusted partner in used Japanese vehicles and machinery exports.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <div className="space-y-2">
            <a href="tel:818034922874" className="flex items-center space-x-2 text-gray-400 hover:text-white">
                <PhoneIcon />
                <span>+81 80-3492-2874</span>
              </a>
              <a href="https://wa.me/+818034922874" className="flex items-center space-x-2 text-gray-400 hover:text-white">
                <PhoneIcon />
                <span>WhatsApp</span>
              </a>
              <a href="mailto:ler.ruchira@gmail.com" className="flex items-center space-x-2 text-gray-400 hover:text-white">
                <MailIcon />
                <span>ler.ruchira@gmail.com</span>
              </a>
              <a href="https://facebook.com/lerco" className="flex items-center space-x-2 text-gray-400 hover:text-white">
                <FacebookIcon />
                <span>Follow us on Facebook</span>
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Location</h3>
            <div className="flex items-start space-x-2 text-gray-400">
              <MapPinIcon />
              <span>447-2 Naka, Shiroi City, Chiba Prefecture, Japan 〒270-1406</span>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} LER Co Ltd. All rights reserved.</p>
          <br></br>
          <p><a href="https://www.duleneragoda.online" className='hover:text-white'>Developed by Dulen Eragoda</a></p>
        </div>
      </div>
    </footer>
  );
}