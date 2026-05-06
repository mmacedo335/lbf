import React from 'react'

import styles from './MeasureTable.module.scss'
import Image from 'next/image'

export interface ImageProps {
  src: string,
  alt: string, 
  width: number, 
  height: number
}

export default function MeasureTable({image, setIsOpen}: {setIsOpen: React.Dispatch<React.SetStateAction<boolean>>, image: ImageProps}) {
  return (
    <div className={styles.overlay} onClick={() => setIsOpen(false)}>
      <div className={styles.container}>
        <button className={styles.closeButton} onClick={() => setIsOpen(false)}>
          <svg xmlns="http://www.w3.org/2000/svg" width="25" height="28" viewBox="0 0 25 28" fill="none">
            <path d="M0.624023 28L10.704 13.216L1.68802 0H4.54402L11.32 10.192C11.768 10.92 12.272 11.76 12.272 11.76H12.384C12.384 11.76 12.888 10.92 13.336 10.192L20.112 0H22.968L13.952 13.216L24.032 28H21.12L13.392 16.408C12.888 15.624 12.384 14.784 12.384 14.784H12.272C12.272 14.784 11.824 15.568 11.264 16.408L3.53602 28H0.624023Z" fill="#5C5B55"/>
          </svg> 
        </button>
        <Image {...image}  />
      </div>
    </div>
  )
}
