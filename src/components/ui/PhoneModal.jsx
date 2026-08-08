import { X, Phone, MessageCircle } from 'lucide-react';
import { personal } from '../../data/portfolioData';

const PhoneModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const rawNumber = personal.phone.replace(/\s+/g, '');
  const whatsappUrl = `https://wa.me/${rawNumber.replace('+', '')}`;
  const callUrl = `tel:${rawNumber}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className="relative bg-slate-800 border border-slate-700 rounded-2xl p-8 w-full max-w-sm shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <h3 className="text-xl font-semibold text-white mb-2 text-center">Get in Touch</h3>
        <p className="text-slate-400 text-sm text-center mb-8">{personal.phone}</p>

        <div className="flex flex-col gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-400 text-white font-medium py-3.5 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-95"
          >
            <MessageCircle size={20} />
            WhatsApp
          </a>
          <a
            href={callUrl}
            className="flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 text-white font-medium py-3.5 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-95"
          >
            <Phone size={20} />
            Call
          </a>
        </div>
      </div>
    </div>
  );
};

export default PhoneModal;
