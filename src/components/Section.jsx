import useInView from '../hooks/useInView'

export default function Section({
  as: Tag = 'section',
  id,
  children,
  className = '',
  innerClassName = '',
  reveal = true,
  ...props
}) {
  const { ref, inView } = useInView()

  return (
    <Tag
      ref={ref}
      id={id}
      className={`${reveal ? 'reveal' : ''} ${reveal && inView ? 'is-visible' : ''} ${className}`}
      {...props}
    >
      <div className={`container-page ${innerClassName}`}>{children}</div>
    </Tag>
  )
}
