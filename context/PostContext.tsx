
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { UserPost } from '../types';
import { USER_POSTS as INITIAL_POSTS } from '../data';

interface PostContextType {
  posts: UserPost[];
  addPost: (post: UserPost) => void;
  deletePost: (id: string) => void;
}

const PostContext = createContext<PostContextType | undefined>(undefined);

export const PostContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [posts, setPosts] = useState<UserPost[]>(INITIAL_POSTS);

  const addPost = (post: UserPost) => {
    setPosts((prev) => [post, ...prev]);
  };

  const deletePost = (id: string) => {
    setPosts((prev) => prev.filter(p => p.id !== id));
  };

  return (
    <PostContext.Provider value={{ posts, addPost, deletePost }}>
      {children}
    </PostContext.Provider>
  );
};

export const usePostContext = () => {
  const context = useContext(PostContext);
  if (context === undefined) {
    throw new Error('usePostContext must be used within a PostContextProvider');
  }
  return context;
};
