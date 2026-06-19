import { Link, useParams } from "react-router-dom";
import blogsData from "../json/blogs.json";
import type { Blog } from "../typescript/BlogType";

const BlogDetails = () => {
  const { id } = useParams();

  const blogs: Blog[] = blogsData;

  const blog = blogs.find(
    (blog) => blog.id === Number(id)
  );

  if (!blog) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <h1 className="text-3xl text-white">
          Blog Not Found
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 p-8">
      <div className="max-w-4xl mx-auto bg-slate-800 rounded-lg p-8">
        <h1 className="text-4xl font-bold text-white mb-6">
          {blog.title}
        </h1>

        <div className="mb-4">
          <span className="text-gray-400">
            Author ID: {blog.userId}
          </span>
        </div>

        <p className="text-gray-300 leading-relaxed mb-8">
          {blog.body}
        </p>

        <div className="flex gap-4">
          <Link
            to={`/author/${blog.userId}`}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          >
            View Author Posts
          </Link>

          <Link
            to="/"
            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
          >
            Back to Blogs
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;