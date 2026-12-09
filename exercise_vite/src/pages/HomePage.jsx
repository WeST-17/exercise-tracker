import ExerciseTable from "../components/ExerciseTable";
import { useExercise } from "../components/ExerciseContext";

const HomePage = () => {
    const { exercises } = useExercise();
    return (
        <>
        <ExerciseTable exercises={exercises}/>
        </>
    )
}

export default HomePage;