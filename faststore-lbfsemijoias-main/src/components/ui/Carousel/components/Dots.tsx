import type { CarouselComponentsType } from '../types'

export function Dots(props: CarouselComponentsType) {
  const { children, ...restProps } = props

  return (
    <button aria-label="Carousel Dots" type="button" {...restProps}>
      {children}
    </button>
  )
}
