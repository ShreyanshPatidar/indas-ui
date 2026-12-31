'use client'
// next/link for an app without Next.js: an ordinary link, without the props only Next.js knows.
import { createElement, forwardRef } from 'react'

export default forwardRef(function Link({ prefetch, replace, scroll, shallow, passHref, legacyBehavior, locale, ...props }, ref) {
  return createElement('a', { ref, ...props })
})
