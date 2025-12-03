import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [completedDays, setCompletedDays] = useLocalStorage('roadmap-completed-days', []);

  // Toggle day completion
  const toggleDayCompletion = (dayNumber) => {
    const isCompleted = completedDays.includes(dayNumber);
    
    if (isCompleted) {
      // Remove day from completed
      setCompletedDays(completedDays.filter(day => day !== dayNumber));
    } else {
      // Add day to completed
      setCompletedDays([...completedDays, dayNumber]);
    }
  };

  // Check if a day is completed
  const isDayCompleted = (dayNumber) => {
    return completedDays.includes(dayNumber);
  };

  // Get completed days count
  const getCompletedCount = () => {
    return completedDays.length;
  };

  const value = {
    completedDays,
    toggleDayCompletion,
    isDayCompleted,
    getCompletedCount,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

