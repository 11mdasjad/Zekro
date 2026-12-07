import './brand-logo.css';

export function BrandLogo({ eager = false }: { eager?: boolean }) {
  return <img
    className="brand-logo"
    src="/images/brand/zekro-indian-glass.svg"
    alt="ZEKRO Indian Glass"
    width={1742}
    height={903}
    loading={eager ? 'eager' : 'lazy'}
    decoding="async"
  />;
}
