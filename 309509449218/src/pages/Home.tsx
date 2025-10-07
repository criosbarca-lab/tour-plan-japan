import TripSummary from '@/components/TripSummary';
import DailyItinerary from '@/components/DailyItinerary';
import AttractionsSection from '@/components/AttractionsSection';
import PracticalInfoSection from '@/components/PracticalInfoSection';
import { itineraryData } from '@/data/itinerary';
import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    // 微信分享功能
    const wechatShareBtn = document.getElementById('wechat-share-btn');
    if (wechatShareBtn) {
      wechatShareBtn.addEventListener('click', function() {
        if (navigator.userAgent.includes('MicroMessenger')) {
          // 微信内浏览器，可以调用微信JS-SDK实现分享
          alert('请点击右上角菜单，选择"分享给朋友"');
        } else {
          // 非微信浏览器，提示用户
          alert('请复制链接到微信中打开并分享');
        }
      });
      
      return () => {
        if (wechatShareBtn) {
          wechatShareBtn.removeEventListener('click', () => {});
        }
      };
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero section */}
      <section className="relative h-80 md:h-96 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Nagoya%20Japan%20winter%20skyline%2C%20cityscape%20with%20traditional%20architecture%2C%20Christmas%20decorations&sign=b42b21bca9f27fa268a042fa12c0abe9" 
            alt="名古屋冬季风景" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">名古屋亲子冬季之旅</h1>
          <p className="text-xl md:text-2xl max-w-2xl drop-shadow-md">8天7晚 · 12月中旬 · 日本名古屋及周边</p>
        </div>
      </section>
      
      <main className="max-w-7xl mx-auto">
        <TripSummary />
        <DailyItinerary days={itineraryData} />
        <AttractionsSection />
        <PracticalInfoSection />
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-xl font-bold mb-2">名古屋亲子旅行行程</h3>
            <p className="text-gray-400 mb-6">祝您和宝宝旅途愉快！</p>
            <div className="flex justify-center space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" title="打印行程">
                <i className="fa-solid fa-print text-xl"></i>
              </a>
              <button id="wechat-share-btn" className="text-gray-400 hover:text-green-400 transition-colors" title="微信分享">
                <i className="fa-brands fa-weixin text-2xl"></i>
              </button>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" title="下载行程">
                <i className="fa-solid fa-download text-xl"></i>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}