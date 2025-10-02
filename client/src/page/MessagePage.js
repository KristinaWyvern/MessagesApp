import { useForm } from "react-hook-form";
import React, { useEffect, useState }from 'react';


export default function MessagePage() {
  const api = "http://localhost:3001";

 

  const [disable, setDisable] = React.useState(false);
  const { register, 
          handleSubmit,
          formState: { errors},
          reset
        } = useForm();

  const addMessageAPI = async (name, phone, message) => {
    const response = await fetch(`${api}/messages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, phone, message}),
    });
    const data = await response.json();
    return data,
    setDisable(false),
    reset();

  };

  const onSubmit = (data) =>{
     setDisable(true);
     addMessageAPI(data.name, data.phone, data.message);
     
     
  }

  return (
    <div className="App-header">
        <p style={{fontSize:"2rem"}}>Форма отправки</p>

      <form onSubmit={handleSubmit(onSubmit)}>

        <input type="text" placeholder="Имя" className='inputItem' {...register("name", {
            required: true,
            minLength: {
              value: 2,
            },
          })}/>
          {errors.name?.type === "required" && (
          <p className='errors'>Укажите имя</p>
        )}
        {errors.name?.type === "minLength" && (
          <p className='errors'>Должно быть минимум 2 символа</p>
        )}
        <br/>
        <input type="tel" placeholder="Номер телефона" className='inputItem'
          {...register("phone", {
            required: true,
            pattern:  /^[\+]375\s[\(]\d{2}[\)]\s\d{3}[\-]\d{2}[\-]\d{2} | [\]80\s[\(]\d{2}[\)]\s\d{3}[\-]\d{2}[\-]\d{2}/i
          })}
        />
         {errors.phone?.type === "required" && (
          <p className='errors'>Укажите номер телефона</p>
        )}
        {errors.phone?.type === "pattern" && (
          <p className='errors'>Формат должен быть: +375 (xx) xxx-xx-xx или 80 (xx) xxx-xx-xx</p>
        )}
        <br/>
        <textarea style={{resize: 'none'}} id="message" type="text" placeholder="Сообщение" className='inputItem' {...register("message", {
            required: true,
            minLength: {
              value: 2,
            },
          })}/>
        {errors.message?.type === "required" && (
          <p className='errors'>Напишите сообщение</p>
        )}
        {errors.message?.type === "minLength" && (
          <p className='errors'>Должно быть минимум 2 символа</p>
        )}
        <br/>
        <button disabled={disable} className='buttom'  type="submit" >Отправить</button>
      </form>
    </div>
  );
}
