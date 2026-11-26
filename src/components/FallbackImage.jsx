const BASE = import.meta.env.BASE_URL

export const imagePath = (name) => `${BASE}images/${name}`

export default function FallbackImage({ src, fallback = imagePath('cafe-real.webp'), ...props }) {
  return (
    <img
      src={src}
      onError={(event) => {
        if (!event.currentTarget.src.endsWith(fallback)) {
          event.currentTarget.src = fallback
        }
      }}
      {...props}
    />
  )
}
