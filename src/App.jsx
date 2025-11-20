import { useState } from 'react';
import styles from './App.module.css';
import data from './data.json';

export const StepsComponent = () => {
  const [steps] = useState(data);

  const [activeIndex, setActiveIndex] = useState(0);

  // флаги
  const isFirstStep = activeIndex === 0;
  const isLastStep = activeIndex === steps.length - 1;

  const handleBack = () => {
    if (!isFirstStep) {
      setActiveIndex(activeIndex - 1);
    }
  };

  const handleNext = () => {
    if (!isLastStep) {
      setActiveIndex(activeIndex + 1);
    } else {
      setActiveIndex(0);
    }
  };

  const handleStepClick = (index) => {
    setActiveIndex(index);
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>Инструкция по готовке пельменей</h1>

        <div className={styles.steps}>
          <div className={styles['steps-content']}>{steps[activeIndex].content}</div>

          {/* Список шагов */}
          <ul className={styles['steps-list']}>
            {steps.map((step, index) => {
              const isActive = index === activeIndex;
              const isDone = index <= activeIndex;

              return (
                <li
                  key={index}
                  className={`${styles['steps-item']}
                              ${isDone ? styles.done : ''}
                              ${isActive ? styles.active : ''}`}
                >
                  <button
                    className={styles['steps-item-button']}
                    onClick={() => handleStepClick(index)}
                  >
                    {index + 1}
                  </button>
                  {step.title}
                </li>
              );
            })}
          </ul>

          <div className={styles['buttons-container']}>
            <button className={styles.button} onClick={handleBack} disabled={isFirstStep}>
              Назад
            </button>

            <button className={styles.button} onClick={handleNext}>
              {isLastStep ? 'Начать сначала' : 'Далее'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
