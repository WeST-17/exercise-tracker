/**
 * Wesley Tsai
 */
import 'dotenv/config';
import express from 'express';
import asyncHandler from 'express-async-handler';
import * as exercises from './exercises_model.mjs';

const PORT = process.env.PORT;
const ERROR_NOT_FOUND = {Error: 'Not found'};
const INVALID_REQUEST = {Error: 'Invalid request'};
const app = express();

app.use(express.json());

app.listen(PORT, async () => {
    await exercises.connect()
    console.log(`Server listening on port ${PORT}...`);
});

/**
 * Create new exercise with name, reps, weight, units, and date provided in the body
 */
const dataValidation = (data, type) => {
    switch(true) {
        case type === "name":
            const name = (typeof(data) === "string");
            if (name === true && data.length > 0) return true;
            return false;
        case type === "reps":
            const reps = (typeof(data) === "number");
            if (reps === true && data > 0) {
                return data % 1 === 0;
            };
            return false;
        case type === "weight":
            const weight = (typeof(data) === "number");
            if (weight === true && data > 0) {
                return data % 1 === 0;
            };
            return false;
        case type === "unit":
            const unit = (typeof(data) === "string");
            if (unit === true && (data === "kgs" || data === "lbs")) return true;
            return false;
        case type === "date":
            const date = (typeof(data) === "string");
            // Date format: MM-DD-YY
            const regex = /^(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])-(\d{2})$/;
            return date === true && regex.test(data);
        default:
            return false;
    }
}

app.post('/exercises', asyncHandler(async (req, res) => {
    let validBody = true;
    for (let key in req.body) {
        if (dataValidation(req.body[key], key) === false || Object.keys(req.body).length !== 5) {
            validBody = false;
            break;
        } else {

        }
    };
    
    if (validBody === true) {
        const exercise = await exercises.createExercise(
            req.body.name,
            req.body.reps,
            req.body.weight,
            req.body.unit,
            req.body.date
        );
        res.status(201).json(exercise);
    } else {
        res.status(400).json(INVALID_REQUEST);
    }
}));

// Returns JSON array of all exercises, returns empty JSON array if collection is empty
app.get('/exercises', asyncHandler(async (req, res) => {
    const allExercises = await exercises.getExercises();
    res.status(200).json(allExercises);
}));

// Get exercise by _id. Returns JSON object with properties of document, including ID. If it does not exist, returns error JSON object.
app.get('/exercises/:_id', asyncHandler(async (req, res) => {
    const id = req.params._id;
    const exerciseID = await exercises.getExerciseById(id);
    if (!exerciseID) {
        res.status(404).json(ERROR_NOT_FOUND);
    } else {
        res.status(200).json(exerciseID);
    };
}));

app.put('/exercises/:_id', asyncHandler(async (req, res) => {
    const id = req.params._id;
    let validBody = true;

    for (let key in req.body) {
        if (!dataValidation(req.body[key], key) || Object.keys(req.body).length !== 5) {
            validBody = false;
            break;
        }
    }
    
    if (validBody === false) {
        res.status(400).json(INVALID_REQUEST);
    } else {
        const updateExercise = await exercises.putExerciseById(id, req.body);
        if (!updateExercise || updateExercise.matchedCount === 0) {
            res.status(404).json(ERROR_NOT_FOUND);
        } else {
            const exercise = await exercises.getExerciseById(id);
            res.status(200).json(exercise);
        }
    };
}));

app.delete('/exercises/:_id', asyncHandler(async (req, res) => {
    const id = req.params._id;
    const deleteExercise = await exercises.deleteExerciseById(id);

    if (deleteExercise < 1) {
        res.status(404).json(ERROR_NOT_FOUND);
    } else {
        res.status(204).send();
    };
}))