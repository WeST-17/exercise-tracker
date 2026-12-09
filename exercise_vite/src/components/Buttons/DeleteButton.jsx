import { useExercise } from "../ExerciseContext";
import { VscTrash } from "react-icons/vsc";

const DeleteButton = ({ exerciseId }) => {
    const { setUpdated } = useExercise();

    const deleteClick = async (e) => {
        e.preventDefault();
        const response = await fetch(`/exercises/${exerciseId}`, {
            method: 'DELETE'
        });

        if (response.status === 204) {
            setUpdated(true);
            alert("Exercise entry deleted.");
        } else {
            alert(`Failed to delete exercise entry. Status code ${response.status}.`)
        }
    }

    return (
        <>
            <button onClick={deleteClick}><VscTrash /></button>
        </>
    )
}

export default DeleteButton;