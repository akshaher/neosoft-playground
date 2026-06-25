import {Suspense} from 'react';
import MealsLoadingPage from "../meals/loading-out"
import classes from "./page.module.css";
import Link from 'next/link';
import MealsGrid from "../components/meals/meals-grid";
import {getAllMeals} from "../lib/meals";

export const metadata={
     title : "All Meals",
     description : "Browse the delicious meals shaerd by vibrant community"
}

async function Meals (){
const meals=await getAllMeals();
return <MealsGrid meals={meals}/>
}

export default async function MealsPage(){

    const meals=await getAllMeals();
    return (
        <>  
    <header className={classes.header}>
     <h1>Delicious meals, created <span className={classes.highlight}>by you</span></h1>
     <p>Choose your favorite receipe and cook it yourself.</p>
     <p className={classes.cta}>
        <Link href="/meals/share">Share Your Favorite Receipe</Link>
     </p>
    </header>
    <main className={classes.main}>
        <Suspense fallback={<MealsLoadingPage/>}>
        <Meals/>
        </Suspense>
    </main>
    </>
    )
}