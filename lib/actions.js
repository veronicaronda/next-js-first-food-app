'use server';

import { redirect } from "next/navigation";
import { saveMeal } from "./meals";

export default async function ShareMeal(prevState, formData){
 const meal = {
            title: formData.get('title'),
            summary: formData.get('summary'),
            instructions: formData.get('instructions'),
            image: formData.get('image'),
            creator: formData.get('name'),
            creator_email: formData.get('email')

        }
        function isInvalid(text){
            return !text || text.trim() === ''
        }
        if(
            isInvalid(meal.title) || 
            isInvalid(meal.summary) ||
            isInvalid(meal.instructions) ||
            meal.image.size === 0 ||
            !meal.image ||
            isInvalid(meal.creator) ||
            !meal.creator_email.includes('@')
            ){
                return {message: 'Invalid input.'}
            }
    await saveMeal(meal);
    redirect('/meals')
}