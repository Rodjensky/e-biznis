import React from 'react';
import { ArrowLeftRight, HandCoins, WalletCards, Wallet } from 'lucide-react';
import { PaymentMethod } from '../../types';

const paymentLogos: Partial<Record<PaymentMethod, { src: string; alt: string }>> = {
  moncash: { src: '/images/moncash-logo.png', alt: 'MonCash' },
  natcash: { src: '/images/natcash-logo.png', alt: 'NatCash' },
};

export const paymentMethodLabel = (method: PaymentMethod | string): string => {
  switch (method) {
    case 'moncash': return 'MonCash';
    case 'natcash': return 'NatCash';
    case 'cash': return 'Espèces';
    case 'card': return 'Carte bancaire';
    case 'transfer': return 'Virement';
    default: return method;
  }
};

export const PaymentMethodIcon: React.FC<{
  method: PaymentMethod | string;
  className?: string;
}> = ({ method, className = 'h-5 w-5' }) => {
  const logo = paymentLogos[method as PaymentMethod];
  if (logo) return <img src={logo.src} alt={logo.alt} className={`${className} shrink-0 object-contain`} />;
  if (method === 'cash') return <HandCoins aria-hidden="true" className={`${className} shrink-0`} />;
  if (method === 'card') return <WalletCards aria-hidden="true" className={`${className} shrink-0`} />;
  if (method === 'transfer') return <ArrowLeftRight aria-hidden="true" className={`${className} shrink-0`} />;
  return <Wallet aria-hidden="true" className={`${className} shrink-0`} />;
};
