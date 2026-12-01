"use client"

import { useContext } from 'react'
import { createContext } from 'react'

type BuilderContextType = any

const BuilderContext = createContext<BuilderContextType >({} as BuilderContextType);

export default function BuilderProvider({ children }: { children: React.ReactNode }) {
    return (
        <BuilderContext.Provider value={{} as BuilderContextType}>
            {children}
        </BuilderContext.Provider>
    );
}


export function useBuilder() {
    return useContext(BuilderContext);
}