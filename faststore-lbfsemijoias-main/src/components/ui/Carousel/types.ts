import type { PropsWithChildren } from 'react'
import type { EmblaOptionsType } from 'embla-carousel'

export type CarouselComponentsType = PropsWithChildren<
  React.DetailedHTMLProps<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  >
>

export type CarouselType = {
  arrows?: boolean
  autoPlay?: number
  stopAutoplayOnClick?: boolean
  children?: React.ReactNode[] | null
  dots?: boolean
  dotType?: 'circle' | 'dash'
  classCustom?: string
  options?: EmblaOptionsType & {
    itemsPerPage?: number
    minHeight?: number
    aspectRatio?: number
    gap?: number;
  }
}

export interface UseCarouselProps {
  autoPlay: number
  stopAutoplayOnClick: boolean | "stopped"
  autoScrollDelay?: number
  options?: EmblaOptionsType & {
      itemsPerPage?: number
      minHeight?: number
      aspectRatio?: number
  },
}