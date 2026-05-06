import React, { useEffect } from 'react'
import { useBuyTogether } from '../BuyTogether'
import ToastCarousel from '../../../../../general/ToastCarousel'
import { useCart } from 'src/sdk/cart'
import {useUI} from '@faststore/ui'

import styles from './ToastAddCart.module.scss'

export default function ToastAddCart() {
  const {toastProducts, setToastProducts} = useBuyTogether()
  const {totalUniqueItems} = useCart()
  const {openCart} = useUI()

  useEffect(() => {
    setTimeout(() => {
      setToastProducts([])
    }, 5000)
  }, [])

  function handleCloseModalOpenCart() {
    setToastProducts([])
    openCart()
  }

  return (
    <div className={styles.container}>
      <ToastCarousel products={toastProducts} />
      <button className={styles.buttonCart} onClick={handleCloseModalOpenCart}>
        Meu Carrinho ({totalUniqueItems})
      </button>
    </div>
  )
}
