import React, { useState, useRef, useEffect} from 'react'

function ExerciseCard(props) {
    const { exercise, i } = props

    const [setsCompleted, setSetsComplete] = useState(0)
    const cardRef = useRef(null);

    function handleSetIncrement() {
        const newCount = setsCompleted + 1;
        setSetsComplete(newCount > 5 ? 5 : newCount);
        
        if (newCount === 5) {
            onCompleteAllSets?.();
        }
        
        if (newCount > 5 && !isLast) {
            setTimeout(() => {
                scrollToNext?.();
            }, 300); 
        }
    }
    useEffect(() => {
        if (i > 0 && setsCompleted === 0) {
            cardRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest'
            });
        }
    }, [setsCompleted, i]);

    return (
        <div ref={cardRef} className='p-4 rounded-md flex flex-col gap-4 bg-slate-950 sm:flex-wrap'>
            <div className='p-4 rounded-md flex flex-col gap-4 bg-slate-950 sm:flex-wrap'>
                <div className='flex flex-col sm:flex-row sm:items-center sm:flex-wrap gap-x-4'>
                    <h4 className='text-3xl hidden sm:inline sm:text-4xl md:text-5xl font-semibold text-slate-400'>
                        0{i + 1}
                    </h4>
                    <h2 className='capitalize whitespace-nowrap truncate max-w-full text-lg sm:text-xl md:text-2xl flex-1 sm:text-center'>{exercise.name.replaceAll("_", " ")}</h2>
                    <p className='text-sm text-slate-400 capitalize'>{exercise.type}</p>
                </div>
                <div className='flex flex-col'>
                    <h3 className='text-slate-400 text-sm'>Muscle Groups</h3>
                    <p className='capitalize'>{exercise.muscles.join(' & ')}</p>
                </div>

                <div className='flex flex-col bg-slate-950 rounded gap-2 '>
                    {exercise.description.split('___').map((val,i) => {
                        return (
                            <div key={i} className='text-sm'>
                                {val}
                            </div>
                        )
                    })}
                </div>

                <div className='grid grid-cols-2 sm:grid-cols-4 sm:place-items-center gap-2'>
                    {['reps', 'rest', 'tempo'].map(info => {
                        return (
                            <div key={info} className='flex flex-col p-2 rounded border-[1.5px] border-solid border-slate-900 w-full'>
                                <h3 className='capitalize text-slate-400 text-sm'>{info === 'reps' ? `${exercise.unit}` : info}</h3>

                                <p className='font-medium'>{exercise[info]}</p>
                            </div>
                        )
                    })}
                    <button 
                        onClick={handleSetIncrement} 
                        className='flex flex-col p-2 rounded border-[1.5px] duration-200 border-solid border-blue-900 hover:border-blue-600 w-full'
                    >
                        <h3 className='text-slate-400 text-sm capitalize'>Sets completed</h3>
                        <p className='font-medium'>
                            {setsCompleted >= 5 ? '5 / 5' : `${setsCompleted} / 5`}
                        </p>
                    </button>
                </div>
            </div>
        </div>    
    )
}

export default ExerciseCard