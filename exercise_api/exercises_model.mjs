/**
 * Wesley Tsai
 */
import mongoose from 'mongoose';
import 'dotenv/config';
import dns from 'node:dns';

dns.setServers(['8.8.8.8', '1.1.1.1']);

const EXERCISE_DB_NAME = 'exercise_db';

let connection = undefined;

/**
 * This function connects to the MongoDB server and to the database
 *  'exercise_db' in that server.
 */
async function connect(){
    try{
        connection = await mongoose.connect(process.env.MONGODB_CONNECT_STRING, 
                {dbName: EXERCISE_DB_NAME});
        console.log("Successfully connected to MongoDB using Mongoose!");
    } catch(err){
        console.log(err);
        throw Error(`Could not connect to MongoDB ${err.message}`)
    }
}

// Define schema
const execiseSchema = mongoose.Schema({
    name: {type: String, required: true},
    reps: {type: Number, required: true},
    weight: {type: Number, required: true},
    unit: {type: String, required: true},
    date: {type: String, required: true}
});

/**
 * Compile the model from the schema. This must be done after defining the schema.
 */

const Exercise = mongoose.model(EXERCISE_DB_NAME, execiseSchema);

/**
 * Create an exercise
 * @param {String} name // name of the exercise
 * @param {Number} reps // Number of times the exercise was performed. Integer > 0
 * @param {Number} weight // weight of the weights used for the exercise. Must be integer greater than 0
 * @param {String} unit // unit of measurement of the weight (kg or lbs)
 * @param {String} date // MM-DD-YY
 * @returns A promise. Resolves to the JSON object for the document created by calling save
 */
const createExercise = async (name, reps, weight, unit, date) => {
    
    // Call constructor to create an instance of the model class Exercise
    const exercise = new Exercise({ 
        name: name,
        reps: reps,
        weight: weight,
        unit: unit,
        date: date
    });

    return exercise.save();
}

/**
 * Get an exercise
 * @param {String} name // name of the exercise
 * @param {Number} reps // Number of times the exercise was performed. Integer > 0
 * @param {Number} weight // weight of the weights used for the exercise. Must be integer greater than 0
 * @param {String} unit // unit of measurement of the weight (kg or lbs)
 * @param {String} date // MM-DD-YY
 * @returns A promise. Resolves to the JSON Array object for all exercises matching the request.
 */
const getExercises = async () => {
    const exercises = Exercise.find({});
    return exercises.exec();
}

/**
 * Get an exercise by ID
 * @param {String} id
 * @returns A promise. Resolves to the JSON Array object for the user matching the request.
 */
const getExerciseById = async (id) => {
    const queryExerciseID = Exercise.findById(id);
    return queryExerciseID.exec();
}

const putExerciseById = async (id, updates) => {
    const filterByID = {_id: id};
    const exerciseToUpdate = Exercise.updateOne(filterByID, updates);
    return exerciseToUpdate.exec();
}

const deleteExerciseById = async (id) => {
    const deleteExercise = await Exercise.deleteOne({ _id: id})
    return deleteExercise.deletedCount;
}

export { connect, createExercise, getExercises, getExerciseById, putExerciseById, deleteExerciseById };