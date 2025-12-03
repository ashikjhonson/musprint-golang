import DayCard from './DayCard';
import './WeekSection.css';

const WeekSection = ({ week }) => {
  return (
    <div className="week-section">
      <div className="week-header">
        <div className="week-number">Week {week.id}</div>
        <div className="week-info">
          <h2 className="week-title">{week.title}</h2>
          <p className="week-dates">{week.dates}</p>
          <p className="week-goal">🎯 {week.goal}</p>
        </div>
      </div>
      
      <div className="week-days">
        {week.days.map((day) => (
          <DayCard key={day.day} day={day} />
        ))}
      </div>
    </div>
  );
};

export default WeekSection;

