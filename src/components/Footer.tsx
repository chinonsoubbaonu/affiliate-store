export default function Footer({ siteName }: { siteName: string }) {
  return (
    <footer className="border-t border-line mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-ink/70 space-y-2">
        <p>
          <strong className="text-ink">Affiliate disclosure:</strong> {siteName} features products
          from third-party retailers. Some links are affiliate links, meaning we may earn a
          commission on qualifying purchases at no extra cost to you. Prices and availability are
          set by the retailer and may change after we publish a listing — always confirm the
          current price on the retailer's site before buying.
        </p>
        <p>
          © {new Date().getFullYear()} {siteName}. All product names, logos, and brands are
          property of their respective owners.
        </p>
      </div>
    </footer>
  );
}
