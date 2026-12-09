import { VscEditCompact } from "react-icons/vsc";
import { useExercise } from "../ExerciseContext";
import { useNavigate } from "react-router-dom";

const EditButton = ({ exercise }) => {
    const { setEditExercise } = useExercise();
    const navigate = useNavigate();

    const editClick = (e) => {
        e.preventDefault();
        setEditExercise(exercise);
        navigate("/edit-exercise")
    }

    return (
        <>
            <button onClick={editClick}><VscEditCompact /></button>
        </>
    )
}

export default EditButton;