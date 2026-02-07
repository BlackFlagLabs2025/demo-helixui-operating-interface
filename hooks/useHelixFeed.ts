import { useState, useEffect, useCallback } from 'react';
import { generateSystemEvent, generateSystemMetrics, SystemEvent, SystemMetrics } from '@/utils/mockSystemFeed';

interface UseHelixFeedOptions {
  maxEvents?: number;
  updateInterval?: number;
}

export function useHelixFeed(options: UseHelixFeedOptions = {}) {
  const { maxEvents = 50, updateInterval = 3000 } = options;

  const [events, setEvents] = useState<SystemEvent[]>([]);
  const [metrics, setMetrics] = useState<SystemMetrics>(generateSystemMetrics());
  const [isActive, setIsActive] = useState(true);

  const addEvent = useCallback(() => {
    const newEvent = generateSystemEvent();
    setEvents(prev => {
      const updated = [newEvent, ...prev];
      return updated.slice(0, maxEvents);
    });
  }, [maxEvents]);

  const updateMetrics = useCallback(() => {
    setMetrics(generateSystemMetrics());
  }, []);

  useEffect(() => {
    if (!isActive) return;

    // Add initial events
    const initialEvents = Array.from({ length: 5 }, () => generateSystemEvent());
    setEvents(initialEvents);

    // Set up interval for new events
    const eventInterval = setInterval(() => {
      addEvent();
    }, updateInterval);

    // Set up interval for metrics
    const metricsInterval = setInterval(() => {
      updateMetrics();
    }, 2000);

    return () => {
      clearInterval(eventInterval);
      clearInterval(metricsInterval);
    };
  }, [isActive, updateInterval, addEvent, updateMetrics]);

  const toggleActive = useCallback(() => {
    setIsActive(prev => !prev);
  }, []);

  const clearEvents = useCallback(() => {
    setEvents([]);
  }, []);

  return {
    events,
    metrics,
    isActive,
    toggleActive,
    clearEvents,
    addEvent,
  };
}

export function useCounter(start: number = 0, end: number = 100, duration: number = 2000) {
  const [count, setCount] = useState(start);

  useEffect(() => {
    const startTime = Date.now();
    const step = (end - start) / (duration / 16); // 60fps

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = start + (end - start) * progress;

      setCount(Math.floor(current));

      if (progress >= 1) {
        clearInterval(timer);
        setCount(end);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [start, end, duration]);

  return count;
}

export function useTypewriter(text: string, speed: number = 50) {
  const [displayText, setDisplayText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setDisplayText('');
    setIsComplete(false);
    let i = 0;

    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayText(prev => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(timer);
        setIsComplete(true);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return { displayText, isComplete };
}

export function useGlitchEffect(trigger: boolean, duration: number = 300) {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    if (trigger) {
      setIsGlitching(true);
      const timer = setTimeout(() => {
        setIsGlitching(false);
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [trigger, duration]);

  return isGlitching;
}
