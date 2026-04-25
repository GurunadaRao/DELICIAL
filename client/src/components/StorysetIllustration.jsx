function StorysetIllustration({
  src,
  alt,
  sourcePage,
  className = "w-full h-auto object-contain",
  showAttribution = true,
}) {
  return (
    <figure>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={className}
      />
      {showAttribution && sourcePage ? (
        <figcaption className="mt-2 text-xs text-stone-500 text-center">
          Illustration by Storyset -{" "}
          <a
            href={sourcePage}
            target="_blank"
            rel="noreferrer"
            className="underline hover:text-stone-700"
          >
            source
          </a>
        </figcaption>
      ) : null}
    </figure>
  );
}

export default StorysetIllustration;
