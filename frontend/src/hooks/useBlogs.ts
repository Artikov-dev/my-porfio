import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { DEFAULT_BLOGS, type BlogItem } from '@/lib/mockBlogs';

// Shared by /blogs and the home page's "latest articles" (same cache key → one request).
// Falls back to the built-in posts while the backend is asleep or unreachable.
export const useBlogs = () => {
  const query = useQuery({
    queryKey: ['blogs'],
    queryFn: async (): Promise<BlogItem[]> => {
      try {
        const res = await api.get('/blogs', { timeout: 6000 });
        if (Array.isArray(res?.data?.data) && res.data.data.length > 0) return res.data.data;
      } catch {
        // backend asleep / offline
      }
      return DEFAULT_BLOGS;
    },
    staleTime: 1000 * 60 * 5,
  });
  return { ...query, blogs: query.data && query.data.length > 0 ? query.data : DEFAULT_BLOGS };
};
