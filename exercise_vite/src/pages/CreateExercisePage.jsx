import { useState } from "react";
import { useExercise } from "../components/ExerciseContext";
import AddExerciseRow from "../components/AddExerciseRow";
import { useNavigate } from "react-router-dom";

const CreateExercisePage = () => {
    const { setUpdated } = useExercise();
    const [edit, setEdit] = useState({unit: "lbs"});
    const navigate = useNavigate();

    const editSubmitHandler = async (e) => {
        e.preventDefault();
        const { name, reps, weight, unit, date } = edit;
        const response = await fetch(`/exercises`, {
            method: 'POST',
            body: JSON.stringify({ name, reps: Number(reps), weight: Number(weight), unit, date }),
            headers: { 'Content-Type': 'application/json' }
        });

        if (response.status === 201) {
            setUpdated(true);
            alert("Exercise was added!");
            navigate('/');
        } else {
            alert(`Failed to add exercise. Status code: ${response.status}`);
            navigate('/');
        };

    };

    return (
        <>
            <form action="/exercises/:_id" method="PUT">
                <fieldset>
                    <legend><h2>Add Exercise</h2></legend>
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
                            <AddExerciseRow edit={edit} setEdit={setEdit}/>
                        </tbody>
                    </table>
                </fieldset>
                <button onClick={editSubmitHandler}>Save</button>
            </form>
        </>
    )

};

export default CreateExercisePage;