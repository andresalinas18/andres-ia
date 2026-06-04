require ("dotenv").config();
const { Client } = require ("pg");

const client = new Client ({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

async function main () {
    await client.connect();

    const result = await client.query(
    "SELECT * FROM tasks;"
    );
    console.log("Buenos días Andrés\n");
    console.log("Aquí tienes tus tareas para hoy:\n");
    result.rows.forEach(task => {
        console.log(`- ${task.title}`);
});

    const events = await client.query(
    "SELECT * FROM events;"
    );
    console.log("\nY aquí tienes tus eventos para hoy:\n");
    events.rows.forEach(event => {
        console.log(`- ${event.title}`);

});
    await client.end();
}
 
main();