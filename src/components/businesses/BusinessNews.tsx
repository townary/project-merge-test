import React from 'react';
import image1 from '@/Assets/newspageimg1.jpg';
import image2 from '@/Assets/newspageimg2.jpg';
import image3 from '@/Assets/newspageimg3.jpg';
import image4 from '@/Assets/newspageimg4.jpg';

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
    link: 'https://indianawinefair.com/',
  },
  {
    image: image2,
    tag: 'Wine Tasting',
    date: 'Sep 9, 2024',
    timeToRead: '06 Minute',
    title: 'Red, Wine & Brew in Mentor to host wine tasting with The Vice',
    link: 'https://indianawinefair.com/',
  },
  {
    image: image3,
    tag: 'Wine Tasting',
    date: 'Sep 9, 2024',
    timeToRead: '06 Minute',
    title: 'Red, Wine & Brew in Mentor to host wine tasting with The Vice',
    link: 'https://indianawinefair.com/',
  },
  {
    image: image4,
    tag: 'Wine Tasting',
    date: 'Sep 9, 2024',
    timeToRead: '06 Minute',
    title: 'Red, Wine & Brew in Mentor to host wine tasting with The Vice',
    link: 'https://indianawinefair.com/',
  },
];

export const BusinessNews: React.FC<BusinessNewsProps> = () => {
  return (
    <div className="w-full max-w-none px-4 md:px-8 py-6">
      {/* Featured News Card */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8 p-4">
        <div className="relative h-80 w-full rounded-lg overflow-hidden">
          <img
            src={newsItems[0].image}
            alt="Featured"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4 bg-white text-xs font-semibold rounded-full px-3 py-1 shadow"
               style={{ padding: '4px 12px', borderRadius: '6px' }}>
            {newsItems[0].tag}
          </div>
        </div>
        <div className="pt-4">
          <p className="text-gray-500 text-sm mb-2">
            {newsItems[0].date} &nbsp;—&nbsp; {newsItems[0].timeToRead}
          </p>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            {newsItems[0].title}
          </h2>
          {/* <a
            href={newsItems[0].link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm font-medium border border-gray-300 rounded-lg text-blue-600 hover:bg-gray-100 transition-all"
            style={{
              padding: '10px 24px 10px 16px',
              borderRadius: '8px',
              borderWidth: '1px',
              height: '40px',
              width: '126px',
            }}
          >
            Read Article
          </a> */}
          <div className="pt-4">
  {/* <p className="text-gray-500 text-sm mb-2">
    {newsItems[0].date} &nbsp;—&nbsp; {newsItems[0].timeToRead}
  </p>
  <h2 className="text-xl font-semibold text-gray-900 mb-4">
    {newsItems[0].title}
  </h2> */}
  <div className="flex justify-end">
    <a
      href={newsItems[0].link}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block text-sm font-medium border border-gray-300 rounded-lg text-blue-600 hover:bg-gray-100 transition-all"
      style={{
        padding: '10px 24px 10px 16px',
        borderRadius: '8px',
        borderWidth: '1px',
        height: '40px',
        width: '126px',
      }}
    >
      Read Article
    </a>
  </div>
</div>

        </div>
      </div>

      {/* Grid of Additional Posts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {newsItems.slice(1).map((item, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden p-4">
            <div className="relative h-48 w-full rounded-lg overflow-hidden">
              <img
                src={item.image}
                alt={`News ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 bg-white text-xs font-semibold rounded-full px-3 py-1 shadow"
                   style={{ padding: '4px 12px', borderRadius: '6px' }}>
                {item.tag}
              </div>
            </div>
            <div className="pt-4">
              <p className="text-gray-500 text-xs mb-1">
                {item.date} &nbsp;—&nbsp; {item.timeToRead}
              </p>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">
                {item.title}
              </h3>
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs font-medium border border-gray-300 rounded-lg text-blue-600 hover:bg-gray-100 transition-all"
                style={{
                  padding: '10px 24px 10px 16px',
                  borderRadius: '8px',
                  borderWidth: '1px',
                  height: '40px',
                  width: '126px',
                }}
              >
                Read Article
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
