import React, { useState, useRef, useEffect } from 'react';

interface SmoothImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
}

export default function SmoothImage({
  src,
  alt,
  className = '',
  onLoad,
  onError,
  ...props
}: SmoothImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setIsLoaded(false);
    setHasError(false);
    if (imgRef.current && imgRef.current.complete) {
      if (imgRef.current.naturalWidth > 0) {
        setIsLoaded(true);
      } else {
        setHasError(true);
      }
    }
  }, [src]);

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      onLoad={(e) => {
        setIsLoaded(true);
        setHasError(false);
        if (onLoad) onLoad(e);
      }}
      onError={(e) => {
        setHasError(true);
        setIsLoaded(false);
        if (onError) onError(e);
      }}
      className={`transition-opacity duration-300 ease-in-out ${
        isLoaded && !hasError ? 'opacity-100' : 'opacity-0'
      } ${className}`}
      {...props}
    />
  );
}
