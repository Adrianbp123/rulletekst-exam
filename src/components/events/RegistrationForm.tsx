"use client";

import { createRegistration } from "@/app/(frontend)/actions";
import { useActionState, useEffect } from "react";
import type { RegistrationState } from "@/app/(frontend)/actions";
import { useRegistrationStore } from "@/store/useRegistrationStore";
import styles from "./RegistrationForm.module.css"

type RegistrationFormProps = {
    eventId: number;
    eventTitle: string;
};

const initialState: RegistrationState = {
    success: false,
    message: "",
};

/**
 * Viser et påmeldingsskjema for en bestemt filmkveld.
 * Bruker Zustand til å huske påmeldinger.
 * 
 * @param props.eventId ID-en til filmkvelden.
 * @param props.eventTitle Tittelen på filmkvelden.
 * @returns JSX for påmeldingsskjemaet.
 */

export default function RegistrationForm({ eventId, eventTitle }: RegistrationFormProps) {
    const [state, formAction, isPending] = useActionState(
        createRegistration,
        initialState
    );

    const registeredEvents = useRegistrationStore((state) => state.registeredEvents);
    const addRegistration = useRegistrationStore((state) => state.addRegistration);
    const isRegistered = registeredEvents.includes(eventId);

    useEffect(() => {
        if (state.success) {
            addRegistration(eventId);
        }
    }, [state.success, eventId, addRegistration]);

    if (state.success || isRegistered) {
        return (
            <section className={styles.confirmation} role="status">
                <h2>Du er meldt på!</h2>
                <p>Vi gleder oss til å se deg på filmkvelden!</p>
            </section>
        );
    }

    return (
        <section className={styles.registration}>
            <h2>Meld deg på {eventTitle}</h2>
            <p className={styles.priceInfo}>Pris: <span className={styles.price}>50</span> kr per person</p>

            <form action={formAction} className={styles.form}>
                <input type="hidden" name="event" value={eventId} />

                <div className={styles.field}>
                    <label htmlFor="name">Navn</label>
                    <input type="text" id="name" name="name" required />
                </div>

                <div className={styles.field}>
                    <label htmlFor="email">E-post</label>
                    <input type="email" id="email" name="email" required />
                </div>

                <div className={styles.field}>
                    <label htmlFor="age">Alder</label>
                    <input type="number" id="age" name="age" min={1} required />
                </div>

                {state.message && (
                    <p  className={styles.error} role="alert">{state.message}</p>
                )}

                <button type="submit" disabled={isPending} className="primary-button">
                    {isPending ? "Registrerer..." : "Registrer påmelding"}
                    </button>
            </form>
        </section>
    )
}