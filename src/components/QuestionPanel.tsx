import { useState } from "react";

interface QuestionPanelProps {
    title: string;
    description: string;
    revealed: boolean;
    onReveal: () => void;
}

export function QuestionPanel({ title, description, revealed, onReveal }: QuestionPanelProps) {
    return (
        <div onClick={onReveal} className={`${revealed ? '' : 'cursor-pointer'}`}>
            { revealed ? (
                <>
                    <h2 className="mb-2">{title}</h2>
                    <p className="text-gray-600">{description}</p>
                </>
            ) : (
                <>
                    <div className="inline-block h-6 bg-gray-200 rounded w-3/4"></div>
                </>
            ) }
            
        </div>
    )
}