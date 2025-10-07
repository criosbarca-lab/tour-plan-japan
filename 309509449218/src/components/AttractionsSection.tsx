import { useState } from 'react';
import { motion } from 'framer-motion';
import { attractions } from '@/data/itinerary';

export default function AttractionsSection() {
  const [activeAttraction, setActiveAttraction] = useState(attractions[0].id);
  
  const activeAttractionData = attractions.find(attraction => attraction.id === activeAttraction);
  
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 mb-12 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">主要景点介绍</h2>
        
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Attraction tabs navigation */}
          <div className="border-b border-gray-200 overflow-x-auto scrollbar-hide">
            <div className="flex p-1 space-x-1 min-w-max">
              {attractions.map((attraction) => (
                <button
                  key={attraction.id}
                  onClick={() => setActiveAttraction(attraction.id)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                    activeAttraction === attraction.id
                      ? 'bg-red-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {attraction.name}
                </button>
              ))}
            </div>
          </div>
          
          {/* Attraction content */}
          {activeAttractionData && (
            <motion.div
              key={activeAttractionData.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="p-6 md:p-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="rounded-xl overflow-hidden shadow-lg relative group">
                  <img
                    src={activeAttractionData.imageUrl}
                    alt={activeAttractionData.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  {activeAttractionData.suitableForKids && (
                    <div className="absolute top-4 right-4 bg-green-500 text-white text-sm font-bold px-3 py-1 rounded-full flex items-center shadow-md">
                      <i className="fa-solid fa-child mr-2"></i> 亲子友好
                    </div>
                  )}
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{activeAttractionData.name}</h3>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 mb-2 flex items-center">
                      <i className="fa-solid fa-star text-yellow-500 mr-2"></i> 景点亮点
                    </h4>
                    <ul className="flex flex-wrap gap-2 mb-4">
                      {activeAttractionData.highlights.map((highlight, index) => (
                        <li key={index} className="bg-blue-100 text-blue-800 text-xs font-medium px-3 py-1 rounded-full">
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 mb-2 flex items-center">
                      <i className="fa-solid fa-info-circle text-gray-500 mr-2"></i> 景点介绍
                    </h4>
                    <p className="text-gray-600 leading-relaxed">{activeAttractionData.description}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-2 flex items-center">
                      <i className="fa-solid fa-wheelchair text-purple-500 mr-2"></i> 无障碍设施
                    </h4>
                    <p className="text-gray-600">{activeAttractionData.accessibility}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}