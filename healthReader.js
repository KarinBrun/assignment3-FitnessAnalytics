const fs = require('fs/promises');

async function healthMetricsFile(file) {
    try{
        let data = await fs.readFile(file, 'utf8');
        let parsedData = JSON.parse(data);
        return parsedData.metrics.length;
    }
    catch(error){
        console.log("Something went wrong: " + error.message);
        return null;
    }
}

//healthMetricsFile('./data/health-metrics.json');

module.exports = { healthMetricsFile };