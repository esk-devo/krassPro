export default function SectionHeading({ children, align = 'center', className = '' }) {
  return (
    <div className={`mb-12 ${align === 'left' ? 'text-left' : 'text-center'} ${className}`}>
      <h2 className="text-2xl md:text-3xl font-bold mb-3">{children}</h2>
      <div className={`w-16 h-1 bg-primary rounded ${align === 'left' ? '' : 'mx-auto'}`} />
    </div>
  )
}