import sqlite3 from "sqlite3";
import slugify from "slugify";
import xss from "xss";
import fs from 'node:fs' 

const db = new sqlite3.Database("meals.db");

// Helper: convert callback → Promise
function runAll(query) {
  return new Promise((resolve, reject) => {
    db.all(query, [], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

// Simulated delay helper
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Get all meals
export async function getAllMeals() {
  await delay(2000); // optional artificial delay

  const meals = await runAll("SELECT * FROM meals");
  console.log(meals);
  
  return meals;
}

export function getMeal(slug) {
  return new Promise((resolve, reject) => {
    db.get(
      "SELECT * FROM meals WHERE slug = ?",
      [slug],
      (err, row) => {
        if (err) reject(err);
        else resolve(row);
      }
    );
  });
}

export async function saveMeal(meal){
    console.log(meal);
    
    meal.instructions=xss(meal.instrcutions);
    meal.slug=slugify(meal.title, {lower:true});

    const extension=meal.image.name.split('.').pop();
    const fileName=`${meal.slug}.${extension}`;
    const stream=fs.createWriteStream(`public/images/${fileName}`);
    const bufferImage= await meal.image.arrayBuffer();
    stream.write(Buffer.from(bufferImage), (error)=>{
         if(error){
            throw new Error("Saving Image Failed!")
         }
    })

    meal.image= `/images/${fileName}`;

    db.prepare(`
        INSERT INTO meals
    (title, summary, instructions, creator, creator_email, image, slug)
    VALUES (@title, @summary, @instructions, @creator, @creator_email,@image,@slug)`).run(meal);

}