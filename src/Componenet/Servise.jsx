import React from 'react'
import { serviceData } from '../assets/Data/ServiceData'

export default function Service() {
  return (
    <section >
      <div className='max-w-[95%] my-10 mx-auto'>
        <h2 className="text-4xl font-bold uppercase tracking-[3px] text-center py-10 text-gray-800">These Are My Services</h2>        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {serviceData.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-lg shadow-md p-5 hover:shadow-xl transition duration-300">
              <img
                src={service.img} alt={service.title} className="w-full h-52 object-cover rounded-md" />
              <h4 className="text-xl font-bold mt-4 mb-2">
                {service.title}
              </h4>
              <p className="text-gray-600 leading-relaxed mb-4">
                {service.description}
              </p>
              <button className="bg-[#B49B8A] text-white px-5 py-2 rounded hover:bg-[#9F8676] transition duration-300">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
