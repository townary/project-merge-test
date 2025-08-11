import React from 'react';
import image1 from './Assets/newspageimg1.jpg';
import image2 from './Assets/newspageimg2.jpg'
import image3 from './Assets/newspageimg3.jpg';
import image4 from './Assets/newspageimg4.jpg';

interface BusinessNewsProps {
  businessId?: string;
}

const newsItems = [
  {
    image: image1,
    tag: 'Wine Tasting',
    date: 'Sep 9, 2024',
    timeToRead: '06 Minute',
    title: 'Red, Wine & Brew in Mentor to host wine tasting with The Vice',
  },
  {
    image: image2,
    tag: 'Wine Tasting',
    date: 'Sep 9, 2024',
    timeToRead: '06 Minute',
    title: 'Red, Wine & Brew in Mentor to host wine tasting with The Vice',
  },
  {
    image: image3,
    tag: 'Wine Tasting',
    date: 'Sep 9, 2024',
    timeToRead: '06 Minute',
    title: 'Red, Wine & Brew in Mentor to host wine tasting with The Vice',
  },
  {
    image: image4,
    tag: 'Wine Tasting',
    date: 'Sep 9, 2024',
    timeToRead: '06 Minute',
    title: 'Red, Wine & Brew in Mentor to host wine tasting with The Vice',
  },
];

export const BusinessNews: React.FC<BusinessNewsProps> = ({ businessId }) => {
  return (
    <div className="space-y-8">
      {/* Featured News Card */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="relative h-80 w-full">
          <img
            src={newsItems[0].image}
            alt="Featured"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4 bg-white px-3 py-1 text-sm font-semibold rounded-full shadow">
            {newsItems[0].tag}
          </div>
        </div>
        <div className="p-6">
          <p className="text-gray-500 text-sm mb-2">
            {newsItems[0].date} &nbsp;—&nbsp; {newsItems[0].timeToRead}
          </p>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">{newsItems[0].title}</h2>
          <button className="text-blue-600 hover:underline text-sm font-medium">
          <a
            href="https://indianawinefair.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 font-medium hover:underline">
            Read Article
            </a></button>
        </div>
      </div>

      {/* Grid of Additional Posts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {newsItems.slice(1).map((item, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="relative h-48 w-full">
              <img
                src={item.image}
                alt={`News ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 bg-white px-2 py-1 text-xs font-semibold rounded-full shadow">
                {item.tag}
              </div>
            </div>
            <div className="p-4">
              <p className="text-gray-500 text-xs mb-1">
                {item.date} &nbsp;—&nbsp; {item.timeToRead}
              </p>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">{item.title}</h3>
              <button className="text-blue-600 hover:underline text-xs font-medium">
                <a
                    href="https://indianawinefair.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 font-medium hover:underline">
                    Read Article
                    </a>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
