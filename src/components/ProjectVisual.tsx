import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface ProjectVisualProps {
  src: string;
  alt: string;
  title: string;
}

export function ProjectVisual({ src, alt, title }: ProjectVisualProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#16161D] via-[#111116] to-[#230C18] p-6 text-center">
        <ShieldCheck className="h-8 w-8 text-[#D45B8E]" aria-hidden="true" />
        <p className="font-display text-sm font-medium text-zinc-200">{title}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    />
  );
}
