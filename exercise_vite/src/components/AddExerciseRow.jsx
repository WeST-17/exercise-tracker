
const AddExerciseRow = ({ edit, setEdit }) => {

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEdit((prev => ({ ...prev, [name]: (name === "reps" || name === "weight") ? Number(value) : value})));
        console.log(edit);
    };

    return (
        <>
            <tr className="row" >
                <td>
                    <label>
                        <input type="text" name="name" value={edit.name} required={true} onChange={handleChange} />
                    </label>
                </td>
                <td>
                    <label>
                        <input type="number" name="reps" value={edit.reps} min="1" required={true} onChange={handleChange} />
                    </label>
                </td>
                <td>
                    <label>
                        <input type="number" name="weight" value={edit.weight} min="1" required={true} onChange={handleChange} />
                    </label>
                </td>
                <td>
                    <label>
                        <select name="unit" id="unit" value={edit.unit} onChange={handleChange} required={true}>
                            <option value="lbs">lbs</option>
                            <option value="kgs">kgs</option>
                        </select>
                    </label>
                </td>
                <td>
                    <label>
                    <input type="text" name="date" value={edit.date} pattern="(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])-(\d{2})" required={true} placeholder={"01-01-26"} onChange={handleChange} />
                    </label>
                </td>
            </tr>
        
        </>
    )
}

export default AddExerciseRow;