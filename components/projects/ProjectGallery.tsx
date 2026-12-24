'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ProjectGalleryProps {
  title: string;
  images: string[];
}

export default function ProjectGallery({ title, images }: ProjectGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  if (images.length === 0) return null;

  const showPrevious = () => setCurrentIndex((index) => (index - 1 + images.length) % images.length);
  const showNext = () => setCurrentIndex((index) => (index + 1) % images.length);

  return (
    <section aria-label={`${title} image gallery`} className="space-y-3">
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-[#090e17]">
        <Image
          src={images[currentIndex]}
          alt={`${title} screenshot ${currentIndex + 1} of ${images.length}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-contain"
        />
        {images.length > 1 && (
          <>
            <div className="absolute inset-y-0 left-3 flex items-center">
              <button type="button" onClick={showPrevious} aria-label="Previous screenshot" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-sm hover:bg-black/85">
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="absolute inset-y-0 right-3 flex items-center">
              <button type="button" onClick={showNext} aria-label="Next screenshot" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-sm hover:bg-black/85">
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1.5 font-mono text-xs text-slate-300">
              {currentIndex + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2" aria-label="Choose a screenshot">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Show screenshot ${index + 1}`}
              aria-pressed={currentIndex === index}
              className={`relative h-20 w-28 shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
                currentIndex === index ? 'border-teal-300' : 'border-white/10 hover:border-white/30'
              }`}
            >
              <Image src={image} alt="" fill sizes="112px" className="object-cover object-top" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
