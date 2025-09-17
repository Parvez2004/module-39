import React, { useState } from 'react';

const batsman = () => {
    const[runs,setRuns] = useState(0);
    const[sixes,setSixes] = useState(0);
    
    const handleSingle = () =>{
        const updateRuns = runs + 1;
        setRuns(updateRuns);
    }
    const handleDouble = () =>{
        const updateRuns = runs + 2;
        setRuns(updateRuns);
    }
    const handleTriple = () =>{
        const updateRuns = runs + 3;
        setRuns(updateRuns);
    }
    const handleFour = () =>{
        const updateRuns = runs + 4;
        setRuns(updateRuns);
    }
    const handleSix = () =>{
        const updateRuns = runs + 6;
        const updateSixes = sixes + 1 ;
        setRuns(updateRuns);
        setSixes(updateSixes);
    }

    return (
        <div>
            <h3>Player: Bangla Batsman</h3>
            <p>Six:{sixes}</p>
            {
                runs>50 && <p>Congratulations you score is 50</p>
            }
            <h1>Score:{runs} </h1>
            <button onClick={handleSingle}>Single</button>
            <button onClick={handleDouble}>Double</button>
            <button onClick={handleTriple}>Triple</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    );
};

export default batsman;