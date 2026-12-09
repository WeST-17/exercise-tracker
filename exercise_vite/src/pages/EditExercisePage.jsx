import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useExercise } from "../components/ExerciseContext";
import EditExerciseRow from "../components/EditExerciseRow";

const EditExercisePage = () => {
    const { editExercise, setUpdated } = useExercise();
    const [edit, setEdit] = useState({});
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        setLoading(true);
        setEdit({ ...editExercise });
        setLoading(false);
    }, [editExercise]);

    const editSubmitHandler = async (e) => {
        e.preventDefault();
        const exerciseID = editExercise._id;
        const { name, reps, weight, unit, date } = edit;
        const response = await fetch(`/exercises/${exerciseID}`, {
            method: 'PUT',
            body: JSON.stringify({ name, reps: Number(reps), weight: Number(weight), unit, date }),
            headers: { 'Content-Type': 'application/json' }
        });

        if (response.status === 200) {
            alert("Exercise edits were saved!");
            setUpdated(true);
            navigate('/');
        } else {
            alert(`Failed to edit exercise. Status code: ${response.status}`);
            navigate('/');
        }

    };

    return (
        <>
            <form action="/exercises/:_id" method="PUT">
                <fieldset>
                    <legend><h2>Edit Selected Exercise</h2></legend>
                    <table className="exercise-table">
                        <thead>
                            <tr>
                                <th><p>Name</p></th>
                                <th><p>Reps</p></th>
                                <th><p>Weight</p></th>
                                <th><p>Unit</p></th>
                                <th><p>Date</p></th>
                            </tr>
                        </thead>
                        <tbody>
                            {!loading && (<EditExerciseRow edit={edit} setEdit={setEdit}/>)}
                        </tbody>
                    </table>
                </fieldset>
                <button onClick={editSubmitHandler}>Save</button>
            </form>
        </>
    )

};

export default EditExercisePage;