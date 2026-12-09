import ExerciseRow from "./ExerciseRow";

const ExerciseTable = () => {
    return (
        <>
            <table className="exercise-table">
                <thead>
                    <tr>
                        <th className="name-cell"><p>Name</p></th>
                        <th><p>Reps</p></th>
                        <th><p>Weight</p></th>
                        <th><p>Unit</p></th>
                        <th><p>Date</p></th>
                        <th><p>Edit</p></th>
                        <th><p>Delete</p></th>
                    </tr>
                </thead>
                <tbody>
                    <ExerciseRow />
                </tbody>
            </table>
        </>
    )
}

export default ExerciseTable;