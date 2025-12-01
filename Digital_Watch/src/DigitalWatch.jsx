import React,{useState,useEffect} from 'react'

const DigitalWatch = () => {
    const[time,setTime]=useState(new Date());
    useEffect(()=>{
        const timerID=setInterval(()=>{
            setTime(new Date());
        },1000);
        return()=>{
            clearInterval(timerID);
        }
    },[]);

    function formatTime(){
        let hours=time.getHours();
        const minutes=time.getMinutes();
        const seconds=time.getSeconds();
        const midian=hours>=12?'PM':'AM';
        hours=hours%12||12;
        
        return `${addLeadingZero(hours)}:${addLeadingZero(minutes)}:${addLeadingZero(seconds)} ${midian}`;
    }
     function addLeadingZero(num){
        return num<10?'0'+num:num;
    }

  return (
    <div className='clock-container'>
        <div className='clock'>
            <span>{formatTime(time)}</span>
        </div>
      
    </div>
  )
}

export default DigitalWatch
