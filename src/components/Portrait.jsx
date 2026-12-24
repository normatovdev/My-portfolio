import me from '../assets/me.webp'

export default function Portrait({ alt, className = '' }) {
  return <img src={me} alt={alt} width="1122" height="1402" className={`aspect-[4/5] rounded-3xl bg-sun object-cover ${className}`} />
}
