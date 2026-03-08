import { amenities } from "../data/amenities.js"
import AmenityCard from "./AmenityCard.jsx"

const Amenities = () => {
  return (
    <div className="grid grid-cols-2 gap-4 mx-3 lg:mx-0">
        {amenities.map((amenity, index) => (
            <AmenityCard key={index} amenity={amenity} />
        ))}
    </div>
  )
}

export default Amenities
