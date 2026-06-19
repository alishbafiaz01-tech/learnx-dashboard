const RecentlyViewed = ({ lessons }) => {
  return (
    <div className="space-y-4">
      <h3 className="font-[Poppins] text-3xl font-semibold text-gray-900 dark:text-gray-100">
        Recently Viewed
      </h3>

      <div className="space-y-4">
        {lessons.map((lesson) => (
          <div
            key={lesson.id}
            className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:shadow-xl transition-shadow duration-300"
          >
            <div>
              <p className="font-[Inter] text-base font-medium text-gray-900 dark:text-gray-100">
                {lesson.title}
              </p>
              <p className="font-[Inter] text-sm text-gray-500 dark:text-gray-400">
                {lesson.course}
              </p>
            </div>

            <button className="bg-blue-600 text-white hover:bg-blue-700 rounded-xl px-6 py-3 font-medium font-[Inter] transition duration-300">
              Continue
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentlyViewed;