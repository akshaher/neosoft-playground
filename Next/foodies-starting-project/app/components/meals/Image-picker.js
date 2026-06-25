"use client";

import classes from "./Image-picker.module.css";
import Image from "next/image";
import { useRef, useState} from "react";

export default function ImagePicker({ label, name }) {
   const [pickedImage, setPickedImage]=useState();
    const imageInput = useRef();

function handleImageChange(event){
    console.log(event);
  const file=event.target.files[0];
  if(!file){
    setPickedImage(null);
    return;
  }

  const fileReader=new FileReader();
  fileReader.onload=()=>{
    setPickedImage(fileReader.result);
  }

  fileReader.readAsDataURL(file);

}

    function handleClick() {
     imageInput.current.click();
  }

  return (
    <div className={classes.picker}>
      <label htmlFor={name}>{label}</label>
      <div className={classes.controls}>
        <div className={classes.preview}>
            {!pickedImage && <p>No Image Picked Yet.</p>}
            {pickedImage && <Image src={pickedImage} alt="The Image selected by user" fill />}
        </div>
        <input
          type="file"
          className={classes.input}
          id={name}
          accept="image/png, image/jpeg"
          name={name}
          ref={imageInput}
          onChange={handleImageChange}
          required
        />
        <button className={classes.button} type="button" onClick={handleClick}>
          Pick an Image
        </button>
      </div>
    </div>
  );
}
