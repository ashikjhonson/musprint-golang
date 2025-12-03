import { useState } from 'react';
import { useUser } from '../context/UserContext';
import './DayCard.css';

const DayCard = ({ day }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { isDayCompleted, toggleDayCompletion } = useUser();
  const isCompleted = isDayCompleted(day.day);

  return (
    <div 
      className={`day-card ${isCompleted ? 'completed' : ''} ${day.isReview ? 'review-day' : ''}`}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className="day-card-header">
        <div className="day-info">
          <div className="day-number">Day {day.day}</div>
          <div className="day-date">{day.date}</div>
        </div>
        <div className="day-title">{day.title}</div>
        <button 
          className={`complete-btn ${isCompleted ? 'completed' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleDayCompletion(day.day);
          }}
        >
          {isCompleted ? '✓' : '○'}
        </button>
      </div>
      
      {isExpanded && (
        <div className="day-card-content">
          <div className="tasks-section">
            <h4>📚 Tasks</h4>
            <ul>
              {day.tasks.map((task, index) => (
                <li key={index}>{task}</li>
              ))}
            </ul>
          </div>
          
          <div className="pow-section">
            <h4>💡 Proof of Work</h4>
            <p>{day.pow}</p>
          </div>
          
          <div className="log-section">
            <span className="log-badge">Daily Log {day.dailyLog}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default DayCard;

