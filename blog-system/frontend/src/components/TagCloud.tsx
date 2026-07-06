import { Tag } from '../types';

interface TagCloudProps {
  tags: Tag[];
  selectedTag?: string;
  onTagClick: (tag: string) => void;
}

export const TagCloud = ({ tags, selectedTag, onTagClick }: TagCloudProps) => {
  const getTagSize = (count: number) => {
    if (count >= 10) return 'text-lg';
    if (count >= 5) return 'text-base';
    return 'text-sm';
  };

  const getTagColor = (count: number) => {
    if (count >= 10) return 'bg-blue-600 text-white';
    if (count >= 5) return 'bg-blue-500 text-white';
    return 'bg-gray-200 text-gray-700';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-bold mb-4 text-gray-800">Popular Tags</h3>
      <div className="flex flex-wrap gap-2">
        {tags.map(tag => (
          <button
            key={tag._id}
            onClick={() => onTagClick(tag.name)}
            className={`px-3 py-1 rounded-full transition-colors ${
              selectedTag === tag.name
                ? 'bg-blue-600 text-white'
                : getTagColor(tag.count)
            } ${getTagSize(tag.count)} hover:opacity-80`}
          >
            {tag.name} ({tag.count})
          </button>
        ))}
      </div>
    </div>
  );
};