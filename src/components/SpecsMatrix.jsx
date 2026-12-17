import { useSectionReveal } from '../utils/useSectionReveal';

const MATERIAL_COLUMNS = [
  {
    title: 'Structure & Enclosure',
    items: [
      { key: 'Glazing & Glasswork', brand: 'Saint-Gobain' },
      { key: 'Cement & Concrete', brand: 'Ultratech Premium' },
      { key: 'Steel Reinforcement', brand: 'JSW Neosteel Fe-550' },
      { key: 'Exterior Protective Paint', brand: 'Asian Paints Apex Ultima' },
    ],
  },
  {
    title: 'Surface & Flooring',
    items: [
      { key: 'Living / Dining Tiles', brand: 'Kajaria Eternity 800x800mm' },
      { key: 'Master Bedroom', brand: 'Premium Engineered Wood' },
      { key: 'Kitchen Countertops', brand: 'Galaxy Black Granite' },
      { key: 'Balcony & Wet Areas', brand: 'Somany Anti-Skid Ceramic' },
    ],
  },
  {
    title: 'Plumbing & Electrical',
    items: [
      { key: 'Sanitaryware', brand: 'Kohler Modern Wall-Hung' },
      { key: 'CP Fittings & Showers', brand: 'Jaquar Artize Collection' },
      { key: 'Modular Switches', brand: 'Legrand / Schneider Electric' },
      { key: 'Concealed Wiring', brand: 'Finolex Fire-Retardant' },
    ],
  },
];

export default function SpecsMatrix() {
  const [revealRef, isVisible] = useSectionReveal();

  return (
    <section
      className="arch-section arch-section--charcoal"
      id="materials"
      aria-labelledby="materials-heading"
    >
      <div
        ref={revealRef}
        className={`arch-container arch-reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div style={{ maxWidth: '64ch' }}>
          <h2 id="materials-heading" className="arch-display-title">
            The Master Specification
          </h2>
          <p className="arch-lead-copy" style={{ marginTop: 14 }}>
            We partner with trusted building material manufacturers so every fixture, surface, and
            structural element meets lasting durability standards.
          </p>
        </div>

        <div className="specs-schedule-grid">
          {MATERIAL_COLUMNS.map((col) => (
            <div key={col.title} className="specs-schedule-col">
              <h3 className="specs-col-heading">{col.title}</h3>
              <ul className="specs-schedule-list">
                {col.items.map((item) => (
                  <li key={item.key} className="specs-schedule-item">
                    <span className="specs-item-key">{item.key}</span>
                    <span className="specs-item-val">{item.brand}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
