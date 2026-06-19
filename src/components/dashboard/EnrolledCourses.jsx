const EnrolledCourses = ({ courses }) => {
  return (
    <div className="space-y-4">
      <h3 className="font-[Poppins] text-3xl font-semibold text-gray-900 dark:text-gray-100">
        Enrolled Courses
      </h3>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300"
          >
            <div className="bg-purple-50 dark:bg-purple-950 h-28 sm:h-32 md:h-36 flex items-center justify-center p-6">
              <img
                src={course.image}
                alt={course.title}
                className="max-h-full max-w-[40%] object-contain"
              />
            </div>

            <div className="p-6">
              <h4 className="font-[Poppins] text-xl font-semibold text-gray-900 dark:text-gray-100 mb-1">
                {course.title}
              </h4>

              <p className="font-[Inter] text-sm text-gray-500 dark:text-gray-400 mb-3">
                by {course.instructor}
              </p>

              <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 font-[Inter] mb-1">
                <span>Progress</span>
                <span>{course.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${course.progress}%` }}
                />
              </div>

              {course.progress === 100 && (
                <span className="inline-flex items-center gap-1 mt-3 bg-green-500 text-white text-xs font-medium px-3 py-1 rounded-full">
                  ✓ Completed
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EnrolledCourses;