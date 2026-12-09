
const EditExerciseRow = ({ edit, setEdit }) => {

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEdit((prev => ({ ...prev, [name]: (name === "reps" || name === "weight") ? Number(value) : value})));
    };

    return (
        <>
            <tr className="row" >
                <td>
                    <label>
                        <input type="text" name="name" value={edit.name ? edit.name : ""} required={true} onChange={handleChange} />
                    </label>
                </td>
                <td>
                    <label>
                        <input type="number" name="reps" value={edit.reps ? edit.reps : 1} min="1" required={true} onChange={handleChange} />
                    </label>
                </td>
                <td>
                    <label>
                        <input type="number" name="weight" value={edit.weight ? edit.weight : 1} min="1" required={true} onChange={handleChange} />
                    </label>
                </td>
                <td>
                    <label>
                        <select name="unit" value={edit.unit ? edit.unit : "lbs"} onChange={handleChange} required={true}>
                            <option value="lbs">lbs</option>
                            <option value="kgs">kgs</option>
                        </select>
                    </label>
                </td>
                <td>
                    <label>
                    <input type="text" name="date" value={edit.date ? edit.date : "01-01-2020"} pattern="(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])-(\d{2})" required={true} onChange={handleChange} />
                    </label>
                </td>
            </tr>
        
        </>
    )
}

export default EditExerciseRow;