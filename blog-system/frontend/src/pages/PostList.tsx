import { useState, useEffect } from 'react';
import { PostCard } from '../components/PostCard';
import { TagCloud } from '../components/TagCloud';
import { Pagination } from '../components/Pagination';
import { postApi, tagApi } from '../api';
import { Post, Tag, Pagination as PaginationType } from '../types';

export const PostList = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [pagination, setPagination] = useState<PaginationType>({ page: 1, limit: 6, total: 0, pages: 1 });
  const [selectedTag, setSelectedTag] = useState<string | undefined>(undefined);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
    fetchTags();
  }, [currentPage, selectedTag]);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const response = await postApi.getAll({
        page: currentPage,
        limit: 6,
        tag: selectedTag,
        sort: 'desc'
      });
      setPosts(response.data.posts);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTags = async () => {
    try {
      const response = await tagApi.getAll();
      setTags(response.data.tags);
    } catch (error) {
      console.error('Error fetching tags:', error);
    }
  };

  const handleTagClick = (tag: string) => {
    setSelectedTag(selectedTag === tag ? undefined : tag);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= pagination.pages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">All Posts</h1>
        {selectedTag && (
          <p className="text-gray-600">Filtered by tag: <span className="text-blue-600 font-medium">{selectedTag}</span></p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No posts found.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {posts.map(post => (
                  <PostCard key={post._id} post={post} />
                ))}
              </div>
              <Pagination
                pagination={pagination}
                currentPage={currentPage}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </div>

        <div className="lg:col-span-1">
          <TagCloud tags={tags} selectedTag={selectedTag} onTagClick={handleTagClick} />
        </div>
      </div>
    </div>
  );
};