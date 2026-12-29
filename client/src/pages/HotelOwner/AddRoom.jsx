import React, { useState } from 'react'
import Title from '../../components/Tittle';
import { assets } from '../../assets/assets';

const AddRoom = () => {
    const [images, setImages] = useState({
        1: null,
        2: null,
        3: null,
        4: null,
    });

    const [input, setInput] = useState({
        roomType: '',
        pricePerNight: 0,
        amenities: {
            'Free wifi': false,
            'Free Breakfast': false,
            'Room Service': false,
            'Mountain Veiw': false,
            'Pool Access': false,

        }
    })
  return (
    <form action="">
      <Title
        title="Add Room"
        subTitle="Fill in the details carefully and accurte room details, pricing, and amenities, to enhance the user booking experience"
      />
      {/* Uploading Area for Image  */}
      <p className="text-gray-800 mt-10">Images</p>
      <div className="grid grid-cols-2 sm:flex gap-4 my-2 flex-wrap">
        {Object.keys(images).map((keys) => (
          <label htmlFor={`roomImages${keys}`} key={keys}>
            <img
              className="max-h-13 cursor-pointer opacity-80"
              src={
                images[keys]
                  ? URL.createObjectURL(images[keys])
                  : assets.uploadArea
              }
              alt=""
            />
            <input
              onChange={(e) =>
                setImages({ ...images, [keys]: e.target.files[0] })
              }
              type="file"
              accept="image/*"
              id={`roomImages${keys}`}
              hidden
            />
          </label>
        ))}
      </div>

      <div className="w-full flex max-sm:flex-col sm:gap-4 mt-4">
        <div className="flex-1 max-w-48">
          <p className="text-gray-800 mt-4">Room Type</p>
          <select
            value={input.roomType}
            onChange={(e) => setInput({ ...images, roomType: e.target.value })}
            name=""
            id=""
            className="border opacity-70 border-gray-300 mt-1 rounded p-2  w-full"
          >
            <option value="">Select Room Type</option>
            <option value="Single Bed">Single Bed</option>
            <option value="Double Bed">Double Bed</option>
            <option value="Luxury Room">Luxury Room</option>
            <option value="Family Suite">Family Suite</option>
          </select>
        </div>
        <div>
          <p className="mt-4 text-gray-800">
            Price <span className="text-xs">/night</span>
          </p>
          <input
            type="number"
            className="border boder-gray-300 mt-1 rounded p-2 w-24"
            placeholder="0"
            value={input.pricePerNight}
            onCanPlay={(e) =>
              setInput({ ...input, pricePerNight: e.target.value })
            }
          />
        </div>
      </div>
      <p className="text-gray-800 mt-4">Amenities</p>

      <div className="flex flex-col flex-wrap mt-1 text-gray-400 max-w-sm gap-3">
        {Object.keys(input.amenities).map((amenity, idx) => (
          <div
            key={idx}
            // htmlFor={`amenities${idx + 1}`}
            // className="flex items-center gap-2 cursor-pointer text-sm"
          >
            <input
              type="checkbox"
              id={`amenities${idx + 1}`}
              checked={input.amenities[amenity]}
              onChange={() =>
                setInput({
                  ...input,
                  amenities: {
                    ...input.amenities,
                    [amenity]: !input.amenities[amenity],
                  }})}/>
            <label htmlFor={`amenities${idx+1}`}>  {amenity}</label>
          </div>
        ))}
      </div>
      <button className='bg-primary hover:bg-primary-dull text-white px-8 py-2 rounded mt-8 cursor-pointer'>Add Room</button>
    </form>
  );
}

export default AddRoom
