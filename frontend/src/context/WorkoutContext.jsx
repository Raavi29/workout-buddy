import { createContext, useReducer } from 'react';

// Global state for workouts, using Context + useReducer (the brief's requirement).
export const WorkoutsContext = createContext();

// The reducer is a pure function: given the current state and an action,
// it returns the next state. All list changes go through here.
export function workoutsReducer(state, action) {
  switch (action.type) {
    case 'SET_WORKOUTS':
      return { workouts: action.payload };
    case 'CREATE_WORKOUT':
      return { workouts: [action.payload, ...state.workouts] };
    case 'DELETE_WORKOUT':
      return {
        workouts: state.workouts.filter((w) => w._id !== action.payload._id),
      };
    default:
      return state;
  }
}

export function WorkoutsContextProvider({ children }) {
  const [state, dispatch] = useReducer(workoutsReducer, { workouts: null });

  return (
    <WorkoutsContext.Provider value={{ ...state, dispatch }}>
      {children}
    </WorkoutsContext.Provider>
  );
}
