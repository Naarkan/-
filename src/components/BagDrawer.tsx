import React, { useState } from 'react';
import { MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { TranslationDict } from '../data/translations';
import { LanguageCode, ProductItem } from '../types/cms';
import { formatSom, getProductPriceSom } from '../utils/currency';
import { ResilientImage } from './ResilientImage';

export interface BagEntry {
  product: ProductItem;
  quantity: number;
}

interface BagDrawerProps {
  open: boolean;
  onClose: () => void;
  items: BagEntry[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  whatsappNumber: string;
  t: TranslationDict;
  language?: LanguageCode;
}

export const BagDrawer: React.FC<BagDrawerProps> = ({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  whatsappNumber,
  t,
  language,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'delivery'>('pickup');
  const [deliveryAddress, setDeliveryAddress] = useState('');

  if (!open) return null;

  const totalSom = items.reduce(
    (sum, entry) => sum + getProductPriceSom(entry.product) * entry.quantity,
    0
  );
  const totalPv = items.reduce((sum, entry) => sum + entry.product.pv * entry.quantity, 0);

  const cleanWhatsapp = whatsappNumber.replace(/[^\d]/g, '');
  const orderText = items
    .map(
      (entry) =>
        `- ${entry.product.name} x${entry.quantity} (${formatSom(getProductPriceSom(entry.product) * entry.quantity, language)} / ${entry.product.pv * entry.quantity} PV)`
    )
    .join('\n');

  const deliveryLabel = deliveryMethod === 'delivery' ? t.catalog.bagDelivery : t.catalog.bagPickup;
  const buyerDetails = [
    customerName.trim() ? `${t.catalog.bagCustomerName}: ${customerName.trim()}` : '',
    customerPhone.trim() ? `${t.catalog.bagCustomerPhone}: ${customerPhone.trim()}` : '',
    deliveryLabel,
    deliveryMethod === 'delivery' && deliveryAddress.trim()
      ? `${t.catalog.bagDeliveryAddress}: ${deliveryAddress.trim()}`
      : '',
  ]
    .filter(Boolean)
    .join('\n');

  const messageBody = [
    `GreenLeaf-Naarkan — ${t.catalog.bagTitle}:`,
    orderText,
    `${t.catalog.bagTotal}: ${formatSom(totalSom, language)} (${totalPv} PV)`,
    buyerDetails,
  ]
    .filter(Boolean)
    .join('\n\n');

  const whatsappUrl = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(messageBody)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t.catalog.bagTitle}
    >
      <div className="w-full max-w-md bg-[#FAFAF7] h-full flex flex-col border-l border-[#11221B]/15">
        <div className="px-6 py-5 border-b border-[#11221B]/10 flex items-center justify-between">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#11221B]">{t.catalog.bagTitle}</h2>
            <p className="text-[11px] text-[#0F4C3A] font-medium mt-0.5">{t.catalog.bagIndividualNote}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-[#11221B]/70 hover:bg-[#F2F4F0]"
            aria-label={t.catalog.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <p className="text-sm text-[#11221B]/70 leading-relaxed py-8 text-center">
              {t.catalog.bagEmpty}
            </p>
          ) : (
            <>
              {items.map((entry) => (
                <div
                  key={entry.product.id}
                  className="flex gap-4 p-3.5 bg-white border border-[#11221B]/10 rounded-xl"
                >
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#F2F4F0] shrink-0">
                    <ResilientImage
                      src={entry.product.imageUrl}
                      alt={entry.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-[#11221B] line-clamp-2">
                        {entry.product.name}
                      </h3>
                      <div className="text-xs font-mono tabular-nums text-[#0F4C3A] mt-1">
                        {formatSom(getProductPriceSom(entry.product) * entry.quantity, language)} ·{' '}
                        {entry.product.pv * entry.quantity} PV
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="inline-flex items-center border border-[#11221B]/15 rounded-md">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.product.id, -1)}
                          className="p-1.5 text-[#11221B] hover:bg-[#F2F4F0]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-mono tabular-nums font-semibold">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.product.id, 1)}
                          className="p-1.5 text-[#11221B] hover:bg-[#F2F4F0]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemove(entry.product.id)}
                        className="p-1.5 text-[#11221B]/55 hover:text-red-700"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Private Individual Delivery & Contact Details */}
              <div className="p-4 bg-white border border-[#11221B]/10 rounded-xl space-y-3">
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F2F4F0] rounded-lg">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('pickup')}
                    className={`px-2.5 py-2 text-xs font-medium rounded-md transition-colors ${
                      deliveryMethod === 'pickup'
                        ? 'bg-white text-[#0F4C3A] shadow-xs'
                        : 'text-[#11221B]/70 hover:text-[#11221B]'
                    }`}
                  >
                    {t.catalog.bagPickup}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('delivery')}
                    className={`px-2.5 py-2 text-xs font-medium rounded-md transition-colors ${
                      deliveryMethod === 'delivery'
                        ? 'bg-white text-[#0F4C3A] shadow-xs'
                        : 'text-[#11221B]/70 hover:text-[#11221B]'
                    }`}
                  >
                    {t.catalog.bagDelivery}
                  </button>
                </div>

                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={t.catalog.bagCustomerName}
                  className="w-full px-3 py-2 text-xs bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg focus:outline-none focus:border-[#0F4C3A]"
                />
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder={t.catalog.bagCustomerPhone}
                  className="w-full px-3 py-2 text-xs bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg focus:outline-none focus:border-[#0F4C3A]"
                />
                {deliveryMethod === 'delivery' && (
                  <input
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder={t.catalog.bagDeliveryAddress}
                    className="w-full px-3 py-2 text-xs bg-[#FAFAF7] border border-[#11221B]/15 rounded-lg focus:outline-none focus:border-[#0F4C3A]"
                  />
                )}
              </div>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-[#11221B]/10 bg-white space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#11221B]/75">{t.catalog.bagTotal}</span>
              <div className="text-right">
                <div className="font-mono tabular-nums text-xl font-semibold text-[#0F4C3A]">
                  {formatSom(totalSom, language)}
                </div>
                <div className="font-mono tabular-nums text-xs text-[#B8862D]">{totalPv} PV</div>
              </div>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#0F4C3A] hover:bg-[#0B3327] rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.catalog.bagSendOrder}</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
