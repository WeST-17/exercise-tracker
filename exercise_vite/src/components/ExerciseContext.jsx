import { createContext, useContext, useState, useEffect } from "react";

const ExerciseContext = createContext(null);

export const ExerciseProvider = ({ children }) => {
    const [exercises, setExercises] = useState([]);
    const [editExercise, setEditExercise] = useState(null);
    const [updated, setUpdated] = useState(false);

    const fetchExerciseData = async () => {
        try {
            const response = await fetch("/exercises");
            const data = await response.json();
            setExercises(data);
        } catch (error) {
            console.error(error)
        }
        
    };

    useEffect(() => {
        fetchExerciseData();
        setUpdated(false);
    }, [updated]);

    return (
        <ExerciseContext.Provider value={{ exercises, setExercises, editExercise, setEditExercise, updated, setUpdated }}>
            { children }
        </ExerciseContext.Provider>
    );
};

export const useExercise = () => {
    return useContext(ExerciseContext);
}