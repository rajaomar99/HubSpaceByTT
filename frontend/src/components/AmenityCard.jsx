const AmenityCard = ({ amenity }) => {
  const Icon = amenity.icon

  return (
      <div className="text-[#0D1E56] shadow-sm text-[0.8rem] md:text-[1rem] flex items-center gap-3 rounded-2xl
       h-14 px-4 py-2 transition-transform transform hover:-translate-y-1 hover:shadow-md active:-translate-y-1 active:shadow-md">

        <Icon color="#13D37E" className="w-5 h-5 min-w-5 min-h-5" />
        <div>{amenity.title}</div>

      </div>
  )
}

export default AmenityCard
