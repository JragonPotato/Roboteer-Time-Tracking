"use client"

import { useCallback, useEffect, useState } from "react";
import { getActivities, killActivity } from "../../lib/actions";
import { useUser } from "@auth0/nextjs-auth0";
import { redirect } from "next/navigation";

export default function Page() {
    const [activities, setActivities] = useState<Record<string, any>[]>([]);
    const {user, isLoading} = useUser();
    const [refresh, setRefresh] = useState({});

    useEffect(() => {
        if (user) getActivities(user.email).then(setActivities)
    }, [user?.email, refresh])

    return (
        <div className="calendar-holder-holder-holder">
            {activities.map((x, i) => {
                console.log(x)
                return (
                    <div className="activity-thing-holder" key={i}>
                        <a className="date-activity" href={`/edit-activity/${x.id}?redirect=%2Fedit-activity`}>{x.squareoncalendar.toLocaleString("sv-SE").substring(0, 10)}</a>
                        <a className="activity" href={`/edit-activity/${x.id}?redirect%2Fedit-activity`}>{x.activity}</a>
                        <button className="trash" onClick={() => {
                            killActivity(x.id)
                            setRefresh({});
                        }}>
                            <svg className="trash-svg" fill="#FFF" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 41.336 41.336">
                                <g>
                                    <path d="M36.335,5.668h-8.167V1.5c0-0.828-0.672-1.5-1.5-1.5h-12c-0.828,0-1.5,0.672-1.5,1.5v4.168H5.001c-1.104,0-2,0.896-2,2
            s0.896,2,2,2h2.001v29.168c0,1.381,1.119,2.5,2.5,2.5h22.332c1.381,0,2.5-1.119,2.5-2.5V9.668h2.001c1.104,0,2-0.896,2-2
            S37.438,5.668,36.335,5.668z M14.168,35.67c0,0.828-0.672,1.5-1.5,1.5s-1.5-0.672-1.5-1.5v-21c0-0.828,0.672-1.5,1.5-1.5
            s1.5,0.672,1.5,1.5V35.67z M22.168,35.67c0,0.828-0.672,1.5-1.5,1.5s-1.5-0.672-1.5-1.5v-21c0-0.828,0.672-1.5,1.5-1.5
            s1.5,0.672,1.5,1.5V35.67z M25.168,5.668h-9V3h9V5.668z M30.168,35.67c0,0.828-0.672,1.5-1.5,1.5s-1.5-0.672-1.5-1.5v-21
            c0-0.828,0.672-1.5,1.5-1.5s1.5,0.672,1.5,1.5V35.67z"/>
                                </g>
                            </svg>
                        </button>
                    </div>
                )
            }
            )}
        </div>
    );
}