import { Link, useParams } from "react-router-dom";
import blogsData from "../json/blogs.json";
import type { Blog } from "../typescript/BlogType";

const Author = () => {
  const { authorId } = useParams();

  const blogs: Blog[] = blogsData;

  const authorBlogs = blogs.filter(
    (blog) => blog.userId === Number(authorId)
  );

  if (authorBlogs.length === 0) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <h1 className="text-3xl text-white">
          No posts found for this author.
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 p-8">
      <h1 className="text-4xl font-bold text-white mb-6">
        Author {authorId}'s Posts
      </h1>

      <div className="space-y-4">
        {authorBlogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-slate-800 rounded-lg p-4"
          >
            <h2 className="text-xl font-semibold text-white mb-2">
              {blog.title}
            </h2>

            <p className="text-gray-300 mb-3">
              {blog.body.substring(0, 100)}...
            </p>

            <Link
              to={`/blog/${blog.id}`}
              className="text-blue-400 hover:text-blue-300"
            >
              View Blog
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Author;