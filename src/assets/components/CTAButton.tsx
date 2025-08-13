import React from 'react'
const CTAButton = ({ children, variant = 'primary' }: { children: React.ReactNode, variant?: 'primary' | 'ghost' }) => (
  <button
    className={
      `inline-flex items-center gap-3 px-5 py-3 rounded-2xl font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 ` +
      (variant === 'primary'
        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg hover:opacity-95'
        : 'bg-white/10 text-white border border-white/10')
    }
  >
    {children}
  </button>
)
export default CTAButton