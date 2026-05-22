// import React, { useEffect, useRef, useState } from "react";

// function Counter() {
//   const [count, setCount] = useState(0);
//   const [running, setRunning] = useState(true);
//   const intervalRef = useRef(null);


//   useEffect(() => {
//     if(running && intervalRef.current === null){
//       intervalRef.current = setInterval(() =>{
//         setCount((prev) => prev + 1);
//       }, 100);
//     }

//    if(!running && intervalRef.current !== null){
//     clearInterval(intervalRef.current);
//     intervalRef.current = null;
//    }
//     return () => {clearInterval(intervalRef.current);};
//   }, [running]);

//   const start = () => setRunning(true);
//   const stop = () => setRunning(false);
//   const reset = () => setCount(0);
//   return (
//     <div>
//       <h1>Counter app : {count}</h1>
//       <button onClick={start}>start</button>
//       <button onClick={stop}>stop</button>
//       <button onClick={reset}>reset</button>
     
//     </div>
//   );
// }
// export default Counter;


import React, { useEffect, useRef, useState } from "react";

function Counter() {

  const [count, setCount] = useState(0);
  const [running, setRunning] = useState(true);
  const intervalRef = useRef(null);

  useEffect(() => {
    if(running && intervalRef.current === null){
      intervalRef.current = setInterval(() => {
        setCount((prev) => prev + 1);
      }, 100);
    }

    if(!running && intervalRef.current !== null){
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    return () => clearInterval(intervalRef.current);

  }, [running])

  const start = () => setRunning(true);
  const stop = () => setRunning(false);
  const reset = () => setCount(0)
  return(
    <div>
      <h1> count : {count}</h1>
      <button onClick={start}>start</button>
      <button onClick={stop}>stop</button>
      <button onClick={reset}>reset</button>
    </div>
  )
}
export default Counter;
