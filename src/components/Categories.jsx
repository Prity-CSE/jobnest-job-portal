import { Link } from "react-router-dom";

const Categories = () => {
  const categories = [
    "Design",
    "Development",
    "Marketing",
    "Finance",
    "Business",
    "Engineering",
  ];

  return (
    <section
      id="categories"
      className="bg-gray-100 dark:bg-slate-800 py-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-5xl font-bold text-center text-black dark:text-white mb-12">
          Browse By Category
        </h1>

        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <Link
              key={index}
              to={`/jobs?category=${category}`}
              className="
                bg-white
                dark:bg-slate-900
                text-black
                dark:text-white
                p-8
                rounded-xl
                shadow-lg
                hover:-translate-y-2
                hover:shadow-2xl
                transition-all
                duration-300
                block
              "
            >
              <h2 className="text-2xl font-semibold">
                {category}
              </h2>

              <p className="mt-3 text-gray-600 dark:text-gray-300">
                Explore jobs in {category}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;