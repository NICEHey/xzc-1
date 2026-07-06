import { Link } from 'react-router-dom';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
}

export const PostCard = ({ post }: PostCardProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {post.coverImage && (
        <img
          src={`http://localhost:3001${post.coverImage}`}
          alt={post.title}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-3">
          {post.tags.map(tag => (
            <span
              key={tag}
              className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
        <h2 className="text-xl font-bold mb-2">
          <Link to={`/posts/${post._id}`} className="text-gray-800 hover:text-blue-600 transition-colors">
            {post.title}
          </Link>
        </h2>
        <p className="text-gray-600 mb-4 line-clamp-2">
          {post.summary}
        </p>
        <div className="flex items-center justify-between text-gray-500 text-sm">
          <span>By {post.author.username}</span>
          <span>{formatDate(post.createdAt)}</span>
        </div>
      </div>
    </div>
  );
};