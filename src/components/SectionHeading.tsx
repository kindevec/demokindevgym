import ScrollReveal from './ScrollReveal';

interface SectionHeadingProps {
  subtitle: string;
  title: string;
  highlight: string;
  description?: string;
  align?: 'center' | 'left' | 'split';
}

export default function SectionHeading({
  subtitle,
  title,
  highlight,
  description,
  align = 'center',
}: SectionHeadingProps) {
  if (align === 'split') {
    return (
      <ScrollReveal className="text-center md:text-left mb-16 flex flex-col md:flex-row justify-between md:items-end gap-6">
        <div>
          <h2 className="text-xs uppercase tracking-[0.2em] mb-4 text-concrete font-bold">{subtitle}</h2>
          <h3 className="text-5xl md:text-7xl font-black text-white uppercase leading-none tracking-tighter">
            {title} <span className="text-volt">{highlight}</span>
          </h3>
        </div>
        {description && (
          <p className="text-concrete max-w-sm text-sm md:text-base leading-relaxed">{description}</p>
        )}
      </ScrollReveal>
    );
  }

  return (
    <ScrollReveal className={`mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      <h2 className="text-xs uppercase tracking-[0.2em] mb-4 text-concrete font-bold">{subtitle}</h2>
      <h3 className="text-4xl md:text-6xl lg:text-7xl font-black text-white uppercase leading-none tracking-tighter">
        {title} <span className="text-volt">{highlight}</span>
      </h3>
      {description && (
        <p className="mt-6 text-concrete font-medium max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}
