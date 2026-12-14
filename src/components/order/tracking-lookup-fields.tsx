type Props = {
  lang: "en" | "fr" | "es";
  phone: string;
  code: string;
  onPhoneChange: (value: string) => void;
  onCodeChange: (value: string) => void;
};

const labels = {
  en: { phone: "Phone number used for the order", code: "Order code" },
  fr: { phone: "Numéro utilisé pour la commande", code: "Code de commande" },
  es: { phone: "Número de teléfono usado para el pedido", code: "Código del pedido" },
} as const;

export function TrackingLookupFields({ lang, phone, code, onPhoneChange, onCodeChange }: Props) {
  const copy = labels[lang];

  return (
    <>
      <label className="grid gap-1 text-sm">
        <span>{copy.phone}</span>
        <input
          value={phone}
          onChange={(e) => onPhoneChange(e.target.value)}
          type="tel"
          autoComplete="tel"
          className="h-10 border border-border bg-background px-3 text-sm focus-ppp"
        />
      </label>
      <label className="grid gap-1 text-sm">
        <span>{copy.code}</span>
        <input
          value={code}
          onChange={(e) => onCodeChange(e.target.value)}
          className="h-10 border border-border bg-background px-3 text-sm focus-ppp"
        />
      </label>
    </>
  );
}
