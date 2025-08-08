'use client';

import { useRef, useState } from "react"
import classes from "./image-picker.module.css"
import Image from "next/image";

export default function ImagePicker({label, name}){
    const [pickedImg, setPickedImg] = useState();
    const imgInput = useRef();
    function handlePickClick(){
        imgInput.current.click()
    }
   
    function handleImgChange(event){
        const file = event.target.files[0]

        if(!file){
            setPickedImg(null)
            return;
        }

        const fileReader = new FileReader();
        fileReader.onload = ()=>{
            setPickedImg(fileReader.result)
        }
        fileReader.readAsDataURL(file)
    }


    return(
        <div className={classes.picker}>
            <label htmlFor={name}>{label}</label>            
            <div className={classes.controls}>
                <div className={classes.preview}>
                    {!pickedImg && <p>No image picked yet.</p>}
                    {pickedImg && (<Image
                    src={pickedImg}
                    alt="The image selected by the user"
                     fill/>)}
                    
                </div>
                <input 
                className={classes.input}
                type="file"
                accept="image/png, image/jpg"
                name={name}
                id={name}
                ref={imgInput}
                onChange={handleImgChange}
                required
                />
                <button type="button" className={classes.button} onClick={handlePickClick}>
                    Pick an image
                </button>
            </div>
        </div>
    )
}