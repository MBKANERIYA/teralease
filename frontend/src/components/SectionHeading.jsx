export default function SectionHeading({ title, subtitle, theme = "light" }) {
  const isDark = theme === "dark";
  return (
    <div className="mb-6 flex items-end justify-between">
      <div>
        <h2 className={`text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>{title}</h2>
        {subtitle && <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-500'}`}>{subtitle}</p>}
      </div>
      <button className={`text-sm font-medium hover:underline transition-colors hidden sm:block ${isDark ? 'text-gray-300 hover:text-white' : 'text-blue-600 hover:text-blue-800'}`}>
        See All
      </button>
    </div>
  );
}
