require('dotenv').config();

// console.log(process.env.USER_NAME); // "Karin"
// console.log(process.env.WEEKLY_GOAL); // "60"

const { healthMetricsFile } = require('./healthReader');
const { workoutCalculator } = require('./workoutReader');

async function processFiles(){
    try{
        let healthResult = await healthMetricsFile('./data/health-metrics.json');
        let workoutResult = await workoutCalculator('./data/workouts.csv');
        let workoutOutput1 = "Total Workouts: " + workoutResult[0];
        let workoutOutput2 = "Total Minutes: " + workoutResult[1];
        let healthOutput = "Total Number of Health Entries: " + healthResult;
        let usernameOutput = "Processing Data for: " + process.env.USER_NAME;
        let weeklyGoalOutput = "Your weekly goal is: " + process.env.WEEKLY_GOAL;
        let metWeeklyGoal = "You have met your weekly goal! Congratulations!";

        console.log(usernameOutput);
        console.log(workoutOutput1);
        console.log(workoutOutput2);
        console.log(healthOutput);
        console.log(weeklyGoalOutput);

        if (workoutResult[1] >= process.env.WEEKLY_GOAL){
            console.log(metWeeklyGoal);
        }
    }
    catch(error){
        console.log("Something went wrong: " + error.message);
    }
}

processFiles();