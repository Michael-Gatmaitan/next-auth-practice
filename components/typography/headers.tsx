import React from 'react'

interface HeaderProps {
  children: React.ReactNode
}

export const Header1 = ({ children }: HeaderProps) => {
  return (
    <div className="text-3xl font-bold font-archivo">{children}</div>
  )
}

export const Header2 = ({ children }: HeaderProps) => {
  return (
    <div className="text-2xl font-bold font-archivo">{children}</div>
  )
}

export const Header3 = ({ children }: HeaderProps) => {
  return (
    <div className="text-xl font-bold font-archivo">{children}</div>
  )
}

export const Header4 = ({ children }: HeaderProps) => {
  return (
    <div className="font-bold font-archivo">{children}</div>
  )
}

// export default headers