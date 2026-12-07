import type { SportType } from "./types";

export default function SportCard({sport}: {sport: SportType}){
    return(
        <div className="sport">
            <h3>name: {sport.name}</h3>
            <h4>Players: {sport.players}</h4>
        </div>
    )
}