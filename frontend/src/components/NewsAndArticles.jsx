import Slider from './Slider';

const articles = [
  {
    id: 1,
    title: "What is repo rate? How does it impact your home loan EMIs in 2025?",
    excerpt: "Explained in this article is the inner working of the repo rate that impacts your home loan EMI.",
    author: "Anuradha Ramamirtham",
    date: "Jun 2025",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    title: "What can you get in 1 crore in Chennai?",
    excerpt: "Emerging localities along the OMR (Old Mahabalipuram Road) such as Sholinganallur, Thoraipakkam and Perungudi are ideal locations for property investment...",
    author: "Harini Balasubramanian",
    date: "Oct 2025",
    image: "https://images.unsplash.com/photo-1582211100318-773df6efb348?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    title: "What is repo rate? How does it impact your home loan EMIs in 2025?",
    excerpt: "Explained in this article is the inner working of the repo rate that impacts your home loan EMI.",
    author: "Anuradha Ramamirtham",
    date: "Jun 2025",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80"
  }
];

export default function NewsAndArticles() {
  return (
    <section>
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-1 text-gray-900">News and Articles</h2>
          <p className="text-sm text-gray-500">Read what's happening in Real Estate</p>
        </div>
        <button className="text-sm font-semibold border border-purple-500 text-purple-600 px-4 py-1.5 rounded-lg hover:bg-purple-50 transition-colors hidden sm:block">
          See all news and articles &gt;
        </button>
      </div>

      <Slider>
        {articles.map((article) => (
          <div 
            key={article.id} 
            className="min-w-[320px] md:min-w-[400px] flex flex-col snap-start cursor-pointer group"
          >
            {/* Image */}
            <div className="h-[220px] rounded-xl overflow-hidden mb-4">
              <img 
                src={article.image} 
                alt={article.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
            </div>

            {/* Content */}
            <div className="flex flex-col flex-grow">
              <h3 className="font-bold text-gray-900 text-lg leading-snug mb-2 line-clamp-2">
                {article.title}
              </h3>
              <p className="text-gray-500 text-sm mb-6 line-clamp-2 leading-relaxed">
                {article.excerpt}
              </p>

              {/* Footer Divider & Author/Date */}
              <div className="mt-auto border-t border-gray-200 pt-4 flex justify-between items-center text-xs text-gray-400 font-medium">
                <span>{article.author}</span>
                <span>{article.date}</span>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
}
