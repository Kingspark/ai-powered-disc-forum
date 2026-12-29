/**
 * The forum's mark: a speech bubble (discussion) holding a spark (AI). Same
 * drawing as `public/favicon.svg`. The bubble takes the text color around it.
 */
export default function BrandMark({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox='7 7 50 52' aria-hidden='true' focusable='false'>
      <path
        fill='currentColor'
        d='M18 9h28a9 9 0 0 1 9 9v20a9 9 0 0 1-9 9H31L18.5 57.5V47H18a9 9 0 0 1-9-9V18a9 9 0 0 1 9-9z'
      />
      <path
        fill='var(--accent)'
        d='M32 12.5Q34.5 25.5 47.5 28Q34.5 30.5 32 43.5Q29.5 30.5 16.5 28Q29.5 25.5 32 12.5z'
      />
    </svg>
  );
}
