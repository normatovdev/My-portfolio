export default function Shot({ project, className = '' }) {
  return (
    <span className={`flex justify-center overflow-hidden px-5 pt-6 sm:px-10 sm:pt-10 ${project.bg} ${className}`}>
      <img src={project.image} alt="" loading="lazy"
        className={project.phone
          ? 'h-auto w-56 max-w-full self-start rounded-t-3xl border-x-6 border-t-6 border-night sm:w-72'
          : 'h-full w-full max-w-5xl rounded-t-xl object-cover object-left-top'} />
    </span>
  )
}
