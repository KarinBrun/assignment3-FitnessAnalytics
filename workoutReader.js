const fs = require('fs');
const csv = require('csv-parser');

async function readWorkouts(file) {
    try{
        return new Promise((resolve, reject) => {
            const results = [];
            
            fs.createReadStream(file)
                .pipe(csv())
                .on('data', (row) => {
                    results.push(row);
                })
                .on('end', () => {
                    resolve(results);
                })
                .on('error', (error) => {
                    reject(error);
                });
        });
    }
    catch(error){
        console.log("Something went wrong: " + error.message);
        return null;
    }
}

async function workoutCalculator(file) {
    try{
        let workoutData = await readWorkouts(file);
        let totalDuration = 0;
        for (let x=0;x<workoutData.length;x++){
            totalDuration = totalDuration + parseInt(workoutData[x].duration);
        }
        return [workoutData.length, totalDuration];
    }
    catch(error){
        console.log("Something went wrong: " + error.message);
        return null;
    }
}

//workoutCalculator("./data/workouts.csv");

module.exports = { workoutCalculator };