import React from "react";

// Usynlig felt som kun boter fyller ut. Posisjonert utenfor skjermen, så det
// ikke påvirker layout. Uncontrolled: les verdien via ref ved innsending.
const HoneypotField = ({
    inputRef,
    label = "Ikke fyll ut dette feltet",
}: {
    inputRef: React.Ref<HTMLInputElement>;
    label?: string;
}) => (
    <div
        aria-hidden="true"
        style={{
            position: "absolute",
            left: "-9999px",
            width: "1px",
            height: "1px",
            overflow: "hidden",
        }}
    >
        <label htmlFor="website">{label}</label>
        <input
            type="text"
            id="website"
            name="website"
            ref={inputRef}
            defaultValue=""
            tabIndex={-1}
            autoComplete="off"
        />
    </div>
);

export default HoneypotField;
