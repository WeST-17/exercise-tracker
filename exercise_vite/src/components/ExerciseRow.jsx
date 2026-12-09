import { useExercise } from "./ExerciseContext";
import EditButton from "./Buttons/EditButton";
import DeleteButton from "./Buttons/DeleteButton";

const ExerciseRow = () => {
    const { exercises } = useExercise();
    return (
        <>
            {exercises.map((exercise) => {
                return (
                    <tr key={exercise._id}>
                        <td><p>{exercise.name}</p></td>
                        <td><p>{exercise.reps}</p></td>
                        <td><p>{exercise.weight}</p></td>
                        <td><p>{exercise.unit}</p></td>
                        <td><p>{exercise.date}</p></td>
                        <td><p><EditButton exercise={exercise} /></p></td>
                        <td><p><DeleteButton exerciseId={exercise._id}/></p></td>
                    </tr>
                )
            })}
        </>
    )
}

export default ExerciseRow;