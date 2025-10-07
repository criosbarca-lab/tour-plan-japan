import { motion } from 'framer-motion';

export default function TripSummary() {
  return (
    <section className="relative bg-gradient-to-b from-red-50 to-white py-12 px-4 sm:px-6 lg:px-8 mb-12 rounded-2xl shadow-md overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-red-100 rounded-full filter blur-3xl opacity-50 transform translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-100 rounded-full filter blur-3xl opacity-50 transform -translate-x-1/3 translate-y-1/3"></div>
      
      <div className="relative max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">名古屋亲子冬季之旅</h1>
          <p className="text-xl text-gray-600">12月中旬 · 8天7晚 · 日本名古屋及周边</p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-xl shadow-lg p-6 transform hover:scale-105 transition-transform duration-300"
          >
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <i className="fa-solid fa-calendar text-red-500 text-xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">8天行程</h3>
            <p className="text-gray-600">D1-D8完整行程，合理安排休息时间，适合带宝宝出行</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg p-6 transform hover:scale-105 transition-transform duration-300"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <i className="fa-solid fa-map-marker-alt text-blue-500 text-xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">7大景点</h3>
            <p className="text-gray-600">名古屋城、德川园、白川乡合掌村等精选景点</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white rounded-xl shadow-lg p-6 transform hover:scale-105 transition-transform duration-300"
          >
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <i className="fa-solid fa-child text-green-500 text-xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">亲子友好</h3>
            <p className="text-gray-600">婴儿车租赁、宝宝餐推荐、无障碍设施全覆盖</p>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-500"
        >
          <h3 className="text-xl font-semibold text-gray-900 mb-3 flex items-center">
            <i className="fa-solid fa-lightbulb text-yellow-500 mr-2"></i>行程亮点
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <li className="flex items-start">
              <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>白川乡合掌村冬季雪景</span>
            </li>
            <li className="flex items-start">
              <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>名古屋港水族馆海豚表演</span>
            </li>
            <li className="flex items-start">
              <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>乐高乐园亲子互动体验</span>
            </li>
            <li className="flex items-start">
              <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>平汤温泉亲子泡脚体验</span>
            </li>
            <li className="flex items-start">
              <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>热田神宫广阔草坪活动空间</span>
            </li>
            <li className="flex items-start">
              <i className="fa-solid fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>12月圣诞主题装饰与活动</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}