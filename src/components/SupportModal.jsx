import React, { useState } from 'react';
import { useApp } from '../store/AppContext';

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const SupportModal = ({ lang, isOpen, setIsOpen }) => {
  const { submitSupportMessage } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    submitSupportMessage(name, email, message);
    setSubmitted(true);
  };

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      setMessage('');
    }, 300);
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity duration-300"
        onClick={handleClose}
      />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-modal-in">
          {submitted ? (
            /* Success State */
            <div className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4 animate-bounce-in">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-[#003366] mb-2">
                {lang === 'en' ? 'Sent successfully!' : lang === 'ru' ? 'Отправлено успешно!' : "Muvaffaqiyatli yuborildi!"}
              </h3>
              <p className="text-gray-500 text-sm mb-6">
                {lang === 'en' ? 'Our team will get back to you within 24 hours.' : lang === 'ru' ? 'Наша команда свяжется с вами в течение 24 часов.' : "Bizning jamoa 24 soat ichida siz bilan bog'lanadi."}
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="px-6 py-2.5 bg-[#00CED1] hover:bg-[#00B8BF] text-white text-sm font-semibold rounded-xl transition-all active:scale-95"
              >
                {lang === 'en' ? 'Close' : lang === 'ru' ? 'Закрыть' : 'Yopish'}
              </button>
            </div>
          ) : (
            /* Form */
            <>
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00CED1" strokeWidth="2" strokeLinecap="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                  <h3 className="font-bold text-[#003366]">
                    {lang === 'en' ? 'Contact Support' : lang === 'ru' ? 'Служба поддержки' : "Yordam xizmati"}
                  </h3>
                </div>
                <button type="button" onClick={handleClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                  <CloseIcon />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                    {lang === 'en' ? 'Your Name' : lang === 'ru' ? 'Ваше имя' : "Ismingiz"}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                    placeholder={lang === 'en' ? 'John Doe' : lang === 'ru' ? 'Иван Иванов' : "Ismingizni kiriting"}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00CED1]/30 focus:border-[#00CED1] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                    {lang === 'en' ? 'Email Address' : lang === 'ru' ? 'Email адрес' : "Email manzil"}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    placeholder="email@example.com"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00CED1]/30 focus:border-[#00CED1] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                    {lang === 'en' ? 'Your Message' : lang === 'ru' ? 'Ваше сообщение' : "Xabaringiz"}
                  </label>
                  <textarea
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    required
                    rows={4}
                    placeholder={lang === 'en' ? 'Describe your issue or question...' : lang === 'ru' ? 'Опишите вашу проблему или вопрос...' : "Muammo yoki savolingizni yozing..."}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00CED1]/30 focus:border-[#00CED1] transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-[#00CED1] hover:bg-[#00B8BF] text-white font-bold text-sm rounded-xl transition-all active:scale-95 shadow-md shadow-[#00CED1]/20 flex items-center justify-center gap-2"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13" /><polyline points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                  {lang === 'en' ? 'Send Message' : lang === 'ru' ? 'Отправить' : "Yuborish"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>

      <style>{`
        @keyframes modal-in {
          from { opacity: 0; transform: scale(0.9) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes bounce-in {
          0% { transform: scale(0); }
          50% { transform: scale(1.15); }
          100% { transform: scale(1); }
        }
        .animate-modal-in { animation: modal-in 0.3s ease-out; }
        .animate-bounce-in { animation: bounce-in 0.5s ease-out; }
      `}</style>
    </>
  );
};

export default SupportModal;
