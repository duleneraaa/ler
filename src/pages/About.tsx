import React from 'react';

export default function About() {
  return (
    <div className="min-h-screen bg-gray-100 py-20">
      <div className="max-w-7xl mx-auto px-5">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2 p-20">
              <h2 className="text-3xl font-bold mb-6">About Us</h2>
              <p className="text-gray-600 mb-6">
                LER Co Ltd is a leading Japanese vehicle and machinery export company based in Tokyo, Japan. 
                We specialize in providing high-quality Japanese vehicles, machinery, and parts to customers worldwide.
              </p>
              <p className="text-gray-600 mb-6">
                With years of experience in the industry, we have built a strong reputation for reliability and 
                customer satisfaction. Our team of experts ensures that each vehicle and piece of machinery meets 
                the highest standards of quality.
              </p>
              <div className="space-y-5">
              <a 
                  href="tel:+818034922874" 
                  className="flex items-center space-x-2 text-gray-600 hover:text-blue-600"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>Call +81 80 3492 2874</span>
                </a>
                <a 
                  href="https://wa.me/+818034922874" 
                  className="flex items-center space-x-2 text-gray-600 hover:text-blue-600"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>Contact via WhatsApp</span>
                </a>
                <a 
                  href="mailto:ler.ruchira@gmail.com" 
                  className="flex items-center space-x-2 text-gray-600 hover:text-blue-600"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>Email ler.ruchira@gmail.com</span>
                </a>
                <a 
                  href="https://facebook.com/lerco" 
                  className="flex items-center space-x-2 text-gray-600 hover:text-blue-600"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                  </svg>
                  <span>Follow us on Facebook</span>
                </a>
                <div className="flex items-start space-x-2 text-gray-600">
                  <svg className="h-5 w-5 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>447-2 Naka, Shiroi City, Chiba Prefecture, Japan 〒270-1406</span>
                </div>
              </div>
            </div>
            <div className="md:w-1/2">
              

              <iframe
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2038.6143908105998!2d140.0557358999743!3d35.82874114568173!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x602278e33825e7bb%3A0xf430070e2fdc9325!2s447-2-7%20Naka%2C%20Shiroi%2C%20Chiba%20270-1406%2C%20Japan!5e1!3m2!1sen!2slk!4v1734900220085!5m2!1sen!2slk" 
               className="w-full h-full min-h-[400px]"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}