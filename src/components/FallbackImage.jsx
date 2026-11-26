export default function FallbackImage({ src, fallback = '/images/cafe-real.webp', ...props }) {
  return (
    <img
      src={src}
      onError={(event) => {
        if (event.currentTarget.src !== window.location.origin + fallback) {
          event.currentTarget.src = fallback
        }
      }}
      {...props}
    />
  )
}
