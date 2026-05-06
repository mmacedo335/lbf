import classNames from 'classnames'
import { Link } from '@faststore/ui'
import NextLink from 'next/link'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'

import styles from './Action.module.scss'

type BaseProps = {
  color: string
  size: 'small' | 'medium' | 'large'
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  as: 'button'
  type: ButtonHTMLAttributes<HTMLButtonElement>['type']
}

type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  as: 'a'
  href: string
}

type ActionProps = BaseProps & (ButtonProps | AnchorProps)

const Action = (props: ActionProps) => {
  const classes = classNames(
    styles.action,
    styles[props.color],
    styles[props.size],
    props.className
  )

  return props.as === 'a' ? (
    <Link {...props} className={classes} href={props.href} as={NextLink} />
  ) : (
    <button {...props} className={classes} type={props.type} />
  )
}

export default Action
