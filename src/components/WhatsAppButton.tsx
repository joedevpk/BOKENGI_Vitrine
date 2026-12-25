import { Phone } from 'lucide-react';

export const WHATSAPP_NUMBER = (import.meta.env.VITE_WHATSAPP_NUMBER ?? '').replace(/\D/g, '');

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function WhatsAppButton({
  message = 'Bonjour, je souhaite obtenir une démonstration de BOKENGI.',
  label = 'WhatsApp',
  className = 'btn border border-surface-border text-ink hover:border-success/40 hover:text-success',
  withIcon = true,
}: {
  message?: string;
  label?: string;
  className?: string;
  withIcon?: boolean;
}) {
  if (!WHATSAPP_NUMBER) return null;
  return (
    <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={className}>
      {withIcon && <Phone className="h-4 w-4" />}
      {label}
    </a>
  );
}
