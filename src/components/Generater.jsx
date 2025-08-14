import React, {useState} from "react";
import SectionWrapper from "./SectionWrapper";
import { SCHEMES, WORKOUTS } from "../utils/swoldier";
import Header from "./Header"
import Buttton from "./Buttton";


function Generater(props) {
  const [showModal, setShowModal] = useState(false);
  const {poison, setPoison, muscles, setMuscles, goal, setgoal, updateWorkout} = props

    function toggleModal() {
        setShowModal(!showModal);
    }

    function updateMuscles(muscleGroup) {
      if (muscles.includes(muscleGroup)) {
        setMuscles(muscles.filter(val=> val !==muscleGroup))
        return
      }
      if (muscles.length >2 ) {
        return
      }
      if (poison!=="individual"){
        setMuscles(muscleGroup)
      }
      
      setMuscles([...muscles, muscleGroup])
      if (muscles.length===3){
        setShowModal(false)
      }
    }

  return (
    <SectionWrapper
      id={'generate'}
      header="Generate Your Workout"
      title={["It's ", "Huge", "o/clock"]}
    >
      <Header
        index={"01"}
        title="Pick Your Poison"
        description="Select your preferred workout type."
      />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {Object.keys(WORKOUTS).map((type, index) => {
          return (
            <button onClick={()=> {
              setMuscles([])
              setPoison(type)
            }}
              className={'bg-slate-950 px-4 rounded-lg border py-3 duration-200 hover:border-blue-600 sm:text-base font-semibold ' + (type===poison ? 'border-blue-600 ' : 'border-blue-400 ')}      
              key={index}
            >
              <p className="capitalize">{type.replaceAll("_", " ")}</p>
            </button>
          );
        })}
      </div>

      <Header
        index={"02"}
        title="Lock on targets"
        description="Select the muscle judged for annihilation."
      />
      <div className=" flex flex-col  bg-slate-950 border border-solid border-blue-400 rounded-lg">
        <button onClick={toggleModal} className="p-3 px-4 relative flex items-center justify-center" >
            <p className="capitalize">{muscles.length===0 ? 'Select muscle groups' : muscles.join(' ')}</p>
            <i className="fa-solid fa-caret-down absolute right-3 top-1/2 -translate-y-1/2"></i>
        </button>
        {showModal && (
          <div className="flex flex-col px-3 pb-3">
            {(poison === 'individual' ? WORKOUTS[poison] : Object.keys(WORKOUTS[poison])).map((muscleGroup, index)=> {
              return (
                <button onClick={()=>updateMuscles(muscleGroup)} className={"hover:text-blue-400 duration-200 "+ (muscles.includes(muscleGroup) ? 'text-blue-400 ' : ' ')} key={index}>
                  <p className="uppercase">{muscleGroup.replaceAll('_' , ' ')}</p>
                </button>
              )
            })}
          </div>)}
      </div>

      <Header
        index={"03"}
        title="Become Juggernaut"
        description="Select your ultimate Objective."
      />
      <div className="grid grid-cols-1 sm:grid-cols-3  gap-4">
        {Object.keys(SCHEMES).map((scheme, index) => {
          return (
            <button onClick={()=> {
              setgoal(scheme)
            }}
              className={'bg-slate-950 rounded-lg border py-3 duration-200 hover:border-blue-600 sm:text-base font-semibol ' + (scheme===goal ? 'border-blue-600 ' : 'border-blue-400 ')} 
              key={index}
            >
              <p className="capitalize">{scheme.replaceAll("_", " ")}</p>
            </button>
          );
        })}
      </div>

      <Buttton func={updateWorkout} text={"Formulate" } />
    </SectionWrapper>

  );
}
export default Generater;
