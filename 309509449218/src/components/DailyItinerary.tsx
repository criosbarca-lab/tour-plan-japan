import { useState } from 'react';
import { motion } from 'framer-motion';
import { ItineraryDay } from '@/data/itinerary';

interface DailyItineraryProps {
  days: ItineraryDay[];
}

export default function DailyItinerary({ days }: DailyItineraryProps) {
  const [activeDay, setActiveDay] = useState(days[0].day);
  
  const activeDayData = days.find(day => day.day === activeDay);
  
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 mb-12">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">每日行程安排</h2>
        
        {/* Day navigation tabs */}
        <div className="flex overflow-x-auto pb-4 mb-8 scrollbar-hide space-x-2">
          {days.map((day) => (
            <button
              key={day.day}
              onClick={() => setActiveDay(day.day)}
              className={`flex-shrink-0 px-5 py-3 rounded-full transition-all duration-300 ${
                activeDay === day.day
                  ? 'bg-red-500 text-white shadow-lg'
                  : 'bg-gray-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              <span className="font-medium">{day.day}</span>
            </button>
          ))}
        </div>
        
        {activeDayData && (
          <motion.div
            key={activeDayData.day}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            {/* Day header */}
            <div className="bg-gradient-to-r from-red-500 to-red-600 text-white p-6">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold">{activeDayData.day} - {activeDayData.date}</h3>
                <div className="flex space-x-2">
                  {activeDayData.highlights.map((highlight, index) => (
                    <span 
                      key={index}
                      className="bg-white/20 px-3 py-1 rounded-full text-sm backdrop-blur-sm"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Day content */}
            <div className="p-6">
              {/* Schedule */}
              <div className="mb-8">
                <h4 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <i className="fa-solid fa-clock text-red-500 mr-2"></i>行程安排
                </h4>
                
                <div className="space-y-4">
                  <div className="flex">
                    <div className="flex-shrink-0 w-24 text-gray-500 font-medium">上午</div>
                    <div className="flex-1 bg-gray-50 p-4 rounded-lg">{activeDayData.schedule.morning}</div>
                  </div>
                  
                  <div className="flex">
                    <div className="flex-shrink-0 w-24 text-gray-500 font-medium">中午</div>
                    <div className="flex-1 bg-gray-50 p-4 rounded-lg">{activeDayData.schedule.noon}</div>
                  </div>
                  
                  <div className="flex">
                    <div className="flex-shrink-0 w-24 text-gray-500 font-medium">下午</div>
                    <div className="flex-1 bg-gray-50 p-4 rounded-lg">{activeDayData.schedule.afternoon}</div>
                  </div>
                  
                  <div className="flex">
                    <div className="flex-shrink-0 w-24 text-gray-500 font-medium">晚上</div>
                    <div className="flex-1 bg-gray-50 p-4 rounded-lg">{activeDayData.schedule.evening}</div>
                  </div>
                </div>
              </div>
              
              {/* Transportation */}
              <div className="mb-8">
                <h4 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <i className="fa-solid fa-bus text-blue-500 mr-2"></i>交通方式
                </h4>
                
                <ul className="space-y-2">
                  {activeDayData.transportation.map((transport, index) => (
                    <li key={index} className="flex items-start">
                      <i className="fa-solid fa-subway text-blue-500 mt-1 mr-3"></i>
                      <span>{transport}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Dining */}
              <div className="mb-8">
                <h4 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <i className="fa-solid fa-utensils text-yellow-500 mr-2"></i>餐饮建议
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <div className="font-medium text-gray-900 mb-1">午餐</div>
                    <div>{activeDayData.dining.lunch}</div>
                  </div>
                  
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <div className="font-medium text-gray-900 mb-1">晚餐</div>
                    <div>{activeDayData.dining.dinner}</div>
                  </div>
                </div>
              </div>
              
              {/* Notes */}
              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <i className="fa-solid fa-child text-green-500 mr-2"></i>亲子友好提示
                </h4>
                
                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                  <ul className="space-y-2">
                    {activeDayData.notes.map((note, index) => (
                      <li key={index} className="flex items-start">
                        <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}