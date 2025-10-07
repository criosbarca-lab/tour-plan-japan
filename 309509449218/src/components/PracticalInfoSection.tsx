import { useState } from 'react';
import { motion } from 'framer-motion';
import { practicalInfo } from '@/data/itinerary';

export default function PracticalInfoSection() {
  const [activeTab, setActiveTab] = useState('weather');
  
  const renderContent = () => {
    switch (activeTab) {
      case 'weather':
        return (
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-2xl text-blue-500">
                <i className="fa-solid fa-snowflake"></i>
              </div>
              <div className="ml-4">
                <div className="text-2xl font-bold">{practicalInfo.weather.temperature}</div>
                <div className="text-gray-600">{practicalInfo.weather.description}</div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">保暖建议</h4>
              <ul className="space-y-2">
                {practicalInfo.weather.tips.map((tip, index) => (
                  <li key={index} className="flex items-start">
                    <i className="fa-solid fa-check text-blue-500 mt-1 mr-2"></i>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
        
      case 'transportation':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center mb-2">
                  <i className="fa-solid fa-subway text-blue-500 mr-2"></i>
                  <h4 className="font-semibold">地铁</h4>
                </div>
                <p className="text-sm text-gray-600">{practicalInfo.transportation.subway}</p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center mb-2">
                  <i className="fa-solid fa-bus text-green-500 mr-2"></i>
                  <h4 className="font-semibold">巴士</h4>
                </div>
                <p className="text-sm text-gray-600">{practicalInfo.transportation.bus}</p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center mb-2">
                  <i className="fa-solid fa-taxi text-yellow-500 mr-2"></i>
                  <h4 className="font-semibold">出租车</h4>
                </div>
                <p className="text-sm text-gray-600">{practicalInfo.transportation.taxi}</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">交通小贴士</h4>
              <ul className="space-y-2">
                {practicalInfo.transportation.tips.map((tip, index) => (
                  <li key={index} className="flex items-start">
                    <i className="fa-solid fa-check text-blue-500 mt-1 mr-2"></i>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
        
      case 'dining':
        return (
          <div className="space-y-4">
            <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
              <h4 className="font-semibold text-gray-900 mb-2">{practicalInfo.dining.childFriendly}</h4>
              <p className="text-sm text-gray-600">多数餐厅可提供宝宝餐或调整口味，请提前告知服务员。</p>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">餐饮小贴士</h4>
              <ul className="space-y-2">
                {practicalInfo.dining.tips.map((tip, index) => (
                  <li key={index} className="flex items-start">
                    <i className="fa-solid fa-check text-yellow-500 mt-1 mr-2"></i>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
        
      case 'accommodation':
        return (
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">推荐住宿区域</h4>
              <p className="text-gray-600 mb-3">{practicalInfo.accommodation.area}</p>
              
              <div className="flex items-center text-sm text-blue-500">
                <i className="fa-solid fa-map-marker-alt mr-1"></i>
                荣商圈或名古屋站附近，交通便利，餐饮选择多
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">住宿小贴士</h4>
              <ul className="space-y-2">
                {practicalInfo.accommodation.tips.map((tip, index) => (
                  <li key={index} className="flex items-start">
                    <i className="fa-solid fa-check text-red-500 mt-1 mr-2"></i>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };
  
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 mb-12">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">实用信息</h2>
        
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Tabs navigation */}
          <div className="border-b border-gray-200">
            <div className="flex overflow-x-auto scrollbar-hide">
              <button
                onClick={() => setActiveTab('weather')}
                className={`px-6 py-4 text-sm font-medium whitespace-nowrap ${
                  activeTab === 'weather'
                    ? 'text-red-500 border-b-2 border-red-500'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <i className="fa-solid fa-cloud mr-2"></i>天气与穿着
              </button>
              
              <button
                onClick={() => setActiveTab('transportation')}
                className={`px-6 py-4 text-sm font-medium whitespace-nowrap ${
                  activeTab === 'transportation'
                    ? 'text-red-500 border-b-2 border-red-500'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <i className="fa-solid fa-subway mr-2"></i>交通指南
              </button>
              
              <button
                onClick={() => setActiveTab('dining')}
                className={`px-6 py-4 text-sm font-medium whitespace-nowrap ${
                  activeTab === 'dining'
                    ? 'text-red-500 border-b-2 border-red-500'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <i className="fa-solid fa-utensils mr-2"></i>餐饮建议
              </button>
              
              <button
                onClick={() => setActiveTab('accommodation')}
                className={`px-6 py-4 text-sm font-medium whitespace-nowrap ${
                  activeTab === 'accommodation'
                    ? 'text-red-500 border-b-2 border-red-500'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <i className="fa-solid fa-bed mr-2"></i>住宿信息
              </button>
            </div>
          </div>
          
          {/* Tabs content */}
          <div className="p-6">
            {renderContent()}
          </div>
        </div>
      </div>
    </section>
  );
}