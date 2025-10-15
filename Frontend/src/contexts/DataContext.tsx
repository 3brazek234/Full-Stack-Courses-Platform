import React, { createContext, useContext, useState } from 'react';
import { Course, User, Enrollment, Category } from '@/types';
import { mockCourses, mockUsers, mockEnrollments, mockCategories } from '@/data/mockData';

interface DataContextType {
  courses: Course[];
  users: User[];
  enrollments: Enrollment[];
  categories: Category[];
  addCourse: (course: Omit<Course, 'id' | 'createdAt'>) => Promise<void>;
  updateCourse: (id: string, course: Partial<Course>) => Promise<void>;
  deleteCourse: (id: string) => Promise<void>;
  addUser: (user: Omit<User, 'id' | 'createdAt'>) => Promise<void>;
  updateUser: (id: string, user: Partial<User>) => Promise<void>;
  deleteUser: (id: string) => Promise<void>;
  deleteEnrollment: (id: string) => Promise<void>;
  addCategory: (category: Omit<Category, 'id' | 'createdAt'>) => Promise<void>;
  updateCategory: (id: string, category: Partial<Category>) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [courses, setCourses] = useState<Course[]>(mockCourses);
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [enrollments, setEnrollments] = useState<Enrollment[]>(mockEnrollments);
  const [categories, setCategories] = useState<Category[]>(mockCategories);

  // Simulate API delay
  const delay = () => new Promise(resolve => setTimeout(resolve, 500));

  const addCourse = async (course: Omit<Course, 'id' | 'createdAt'>) => {
    await delay();
    const newCourse: Course = {
      ...course,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setCourses(prev => [newCourse, ...prev]);
  };

  const updateCourse = async (id: string, courseUpdate: Partial<Course>) => {
    await delay();
    setCourses(prev => prev.map(c => c.id === id ? { ...c, ...courseUpdate } : c));
  };

  const deleteCourse = async (id: string) => {
    await delay();
    setCourses(prev => prev.filter(c => c.id !== id));
  };

  const addUser = async (user: Omit<User, 'id' | 'createdAt'>) => {
    await delay();
    const newUser: User = {
      ...user,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setUsers(prev => [newUser, ...prev]);
  };

  const updateUser = async (id: string, userUpdate: Partial<User>) => {
    await delay();
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...userUpdate } : u));
  };

  const deleteUser = async (id: string) => {
    await delay();
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  const deleteEnrollment = async (id: string) => {
    await delay();
    setEnrollments(prev => prev.filter(e => e.id !== id));
  };

  const addCategory = async (category: Omit<Category, 'id' | 'createdAt'>) => {
    await delay();
    const newCategory: Category = {
      ...category,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setCategories(prev => [newCategory, ...prev]);
  };

  const updateCategory = async (id: string, categoryUpdate: Partial<Category>) => {
    await delay();
    setCategories(prev => prev.map(c => c.id === id ? { ...c, ...categoryUpdate } : c));
  };

  const deleteCategory = async (id: string) => {
    await delay();
    setCategories(prev => prev.filter(c => c.id !== id));
  };

  return (
    <DataContext.Provider
      value={{
        courses,
        users,
        enrollments,
        categories,
        addCourse,
        updateCourse,
        deleteCourse,
        addUser,
        updateUser,
        deleteUser,
        deleteEnrollment,
        addCategory,
        updateCategory,
        deleteCategory,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
};
